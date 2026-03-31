require('dotenv').config();
const restify = require('restify');
const { CloudAdapter, ConfigurationServiceClientCredentialFactory, createBotFrameworkAuthenticationFromConfiguration } = require('botbuilder');
const { EsentiveBot } = require('./bot');

const server = restify.createServer();
server.use(restify.plugins.bodyParser());
server.listen(process.env.PORT || 3978, () => {
    console.log(`\n🤖 Bot Serveur en écoute sur ${server.url}`);
});

const credentialsFactory = new ConfigurationServiceClientCredentialFactory({
    MicrosoftAppId: process.env.MicrosoftAppId,
    MicrosoftAppPassword: process.env.MicrosoftAppPassword,
    MicrosoftAppType: process.env.MicrosoftAppType || 'MultiTenant',
    MicrosoftAppTenantId: process.env.MicrosoftAppTenantId
});
const botFrameworkAuthentication = createBotFrameworkAuthenticationFromConfiguration(null, credentialsFactory);
const adapter = new CloudAdapter(botFrameworkAuthentication);

adapter.onTurnError = async (context, error) => {
    console.error(`\n [onTurnError] Unhandled error: ${ error }`);
    await context.sendActivity('Le bot a rencontré une erreur technique interne.');
};

const myBot = new EsentiveBot();

server.post('/api/messages', async (req, res) => {
    await adapter.process(req, res, (context) => myBot.run(context));
});
