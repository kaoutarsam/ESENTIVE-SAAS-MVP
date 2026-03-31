const { ActivityHandler, MessageFactory, CardFactory } = require('botbuilder');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'https://fake.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'fake-key';
const supabase = createClient(supabaseUrl, supabaseKey);

const SCENARIO_CACHE = new Map();

class EsentiveBot extends ActivityHandler {
    constructor() {
        super();

        this.onMessage(async (context, next) => {
            const teamsUserId = context.activity.from.id; 

            if (context.activity.text && context.activity.text.toLowerCase().includes('lancer')) {
                // Pour le test MVP local
                await this.triggerScenario(context, 'phishing_01', 'node_intro');
                return await next();
            }

            if (context.activity.value && context.activity.value.action === 'node_click') {
                const payload = context.activity.value;
                const { scenario_id, node_id, choice_id, is_correct, next_node, score_impact } = payload;
                
                await supabase.from('interaction_events').insert([{ 
                    scenario_id, 
                    node_id, 
                    choice_id,
                    is_correct,
                    teams_user_id: teamsUserId
                }]);

                if (score_impact) {
                    await supabase.rpc('update_user_score', { 
                        p_teams_id: teamsUserId, 
                        p_impact: score_impact 
                    });
                }

                if (next_node) {
                    await this.triggerScenario(context, scenario_id, next_node);
                }
            } else {
                await context.sendActivity("Tape **'Lancer'** pour tester le scénario Adaptive Cards.");
            }
            await next();
        });
    }

    async triggerScenario(context, scenarioId, nodeId) {
        if (!SCENARIO_CACHE.has(scenarioId)) {
            const { data, error } = await supabase.from('scenarios').select('json_data').eq('id', scenarioId).single();
            if (error || !data) {
                return await context.sendActivity("⚠️ Scénario non trouvé en base. As-tu bien inséré 'phishing_01' dans Supabase ?");
            }
            SCENARIO_CACHE.set(scenarioId, data.json_data);
        }

        const nodesList = SCENARIO_CACHE.get(scenarioId);
        const nodeData = nodesList[nodeId];
        if (!nodeData) return;

        const cardBody = [
            { type: "TextBlock", text: nodeData.title, weight: "Bolder", size: "Large", color: nodeData.type === 'feedback' ? "Attention" : "Default" },
            { type: "TextBlock", text: nodeData.text, wrap: true }
        ];

        const cardActions = [];
        if (nodeData.choices) {
            nodeData.choices.forEach(choice => {
                cardActions.push({
                    type: "Action.Submit",
                    title: choice.text,
                    data: {
                        action: 'node_click',
                        scenario_id: scenarioId,
                        node_id: nodeId,
                        choice_id: choice.id,
                        is_correct: choice.is_correct,
                        score_impact: choice.score_impact,
                        next_node: choice.next_node
                    }
                });
            });
        }

        const adaptiveCard = CardFactory.adaptiveCard({
            type: "AdaptiveCard",
            version: "1.4",
            body: cardBody,
            actions: cardActions
        });

        await context.sendActivity({ attachments: [adaptiveCard] });
    }
}

module.exports.EsentiveBot = EsentiveBot;
