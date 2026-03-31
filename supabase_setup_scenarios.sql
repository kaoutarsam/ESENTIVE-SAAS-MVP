-- ==========================================
-- 1. Table Scenarios
-- ==========================================
CREATE TABLE IF NOT EXISTS public.scenarios (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    json_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 2. Modify Interactions / Campaigns if needed
-- (Assumons que 'scenario_id' existe déjà dans campaigns car utilisé dans LaunchCampaignModal)
-- ==========================================

-- ==========================================
-- 3. Insert Baseline Scenarios
-- ==========================================
INSERT INTO public.scenarios (id, title, json_data) VALUES
(
  'password_01',
  'Sensibilisation Mots de passe',
  '{
    "description": "Campagne courte sur la création et la gestion de mots de passe robustes.",
    "context": "Vous recevez une alerte indiquant une activité inhabituelle sur votre compte professionnel et vous devez vous reconnecter rapidement pour vérifier.",
    "situation": "Vous utilisez un mot de passe simple et similaire sur plusieurs outils, messagerie, VPN et applications internes.",
    "estimated_duration_minutes": 2,
    "questions": [
      {
        "question": "Votre mot de passe est \"Azerty123!\", est-il sécurisé ?",
        "options": ["Oui largement suffisant", "Non, mot de passe trop faible", "Oui s''il est changé tous les mois"],
        "correctAnswer": "Non, mot de passe trop faible",
        "explanation": "Les mots de passe courts ou basés sur des mots du dictionnaire avec une majuscule et un chiffre à la fin sont facilement devinables par des attaques automatisées."
      },
      {
        "question": "Peut-on utiliser le même mot de passe sur plusieurs comptes ?",
        "options": ["Oui pour simplifier", "Non, réutilisation interdite", "Seulement pour les comptes non critiques"],
        "correctAnswer": "Non, réutilisation interdite",
        "explanation": "Si un service est compromis, tous vos autres comptes utilisant ce même mot de passe le seront également."
      },
      {
        "question": "Le MFA (authentification multifacteur) est-il nécessaire ?",
        "options": ["Optionnel", "MFA indispensable", "Seulement pour les administrateurs"],
        "correctAnswer": "MFA indispensable",
        "explanation": "Le MFA rajoute une couche de sécurité très efficace même si votre mot de passe a été volé."
      }
    ],
    "key_messages": [
      "Utiliser une phrase de passe longue et unique.",
      "Ne jamais réutiliser ses mots de passe.",
      "Activer le MFA dès que possible."
    ]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, json_data = EXCLUDED.json_data;

INSERT INTO public.scenarios (id, title, json_data) VALUES
(
  'phishing_01',
  'Simulation Phishing',
  '{
    "description": "Faux email de credential harvesting ciblant les identifiants Office 365.",
    "context": "Vous recevez un email urgent du service IT demandant de vérifier vos identifiants.",
    "situation": "Le mail contient un lien vers une fausse page de connexion.",
    "estimated_duration_minutes": 3,
    "questions": [
      {
        "question": "Faut-il cliquer immédiatement ?",
        "options": ["Oui si c''est urgent", "Ne pas cliquer sans vérification", "Oui si c''est le service IT"],
        "correctAnswer": "Ne pas cliquer sans vérification",
        "explanation": "L''urgence est un levier émotionnel classique utilisé par les attaquants pour vous faire baisser la garde."
      },
      {
        "question": "Que vérifier avant toute action ?",
        "options": ["Vérifier expéditeur, URL et contexte", "L''orthographe uniquement", "L''antivirus"],
        "correctAnswer": "Vérifier expéditeur, URL et contexte",
        "explanation": "L''adresse réelle de l''expéditeur et l''URL (en la survolant sans cliquer) sont les premiers indicateurs de phishing."
      },
      {
        "question": "Que faire si vous avez saisi vos identifiants ?",
        "options": ["Ne rien dire et espérer", "Changer immédiatement le mot de passe et alerter", "Attendre de voir"],
        "correctAnswer": "Changer immédiatement le mot de passe et alerter",
        "explanation": "La rapidité de réaction est primordiale pour empêcher l''attaquant de se connecter ou de pivoter."
      }
    ],
    "key_messages": [
      "Le phishing est la principale porte d’entrée.",
      "Toujours vérifier avant d’agir.",
      "Réagir rapidement limite les impacts."
    ]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, json_data = EXCLUDED.json_data;

INSERT INTO public.scenarios (id, title, json_data) VALUES
(
  'onboarding_01',
  'Onboarding Cyber',
  '{
    "description": "Parcours d''accueil pour les nouveaux arrivants sur les bonnes pratiques générales.",
    "context": "Vous venez d’intégrer l’entreprise et recevez vos accès.",
    "situation": "Vos identifiants sont temporaires.",
    "estimated_duration_minutes": 3,
    "questions": [
      {
        "question": "Faut-il changer son mot de passe initial ?",
        "options": ["Changement immédiat du mot de passe", "Seulement à la demande de l''IT", "Jamais"],
        "correctAnswer": "Changement immédiat du mot de passe",
        "explanation": "Un mot de passe transmis par e-mail ou papier est par définition compromis."
      },
      {
        "question": "Peut-on partager ses accès ?",
        "options": ["Oui avec son responsable", "Ne jamais partager ses identifiants", "Oui temporairement"],
        "correctAnswer": "Ne jamais partager ses identifiants",
        "explanation": "Les accès sont strictement personnels pour garantir la traçabilité des actions."
      },
      {
        "question": "Quelles bonnes pratiques adopter ?",
        "options": ["Activer MFA", "Désactiver son antivirus", "Utiliser un VPN gratuit"],
        "correctAnswer": "Activer MFA",
        "explanation": "L''authentification multifacteur est la protection la plus simple et efficace sur les accès distants."
      }
    ],
    "key_messages": [
      "L’onboarding est critique.",
      "Chaque utilisateur est responsable.",
      "Sécuriser dès le premier jour."
    ]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, json_data = EXCLUDED.json_data;

INSERT INTO public.scenarios (id, title, json_data) VALUES
(
  'incident_01',
  'Signalement d''Incident',
  '{
    "description": "Exercice simulant un comportement suspect nécessitant un signalement immédiat.",
    "context": "Vous détectez une activité suspecte (logiciel inconnu, email très étrange).",
    "situation": "Vous hésitez à signaler de peur de déranger.",
    "estimated_duration_minutes": 2,
    "questions": [
      {
        "question": "Faut-il signaler immédiatement ?",
        "options": ["Plus tard", "Signalement immédiat", "Attendre demain"],
        "correctAnswer": "Signalement immédiat",
        "explanation": "Chaque minute compte en cas d''intrusion. Une détection rapide réduit le coût de l''incident."
      },
      {
        "question": "Est-ce grave de se tromper ?",
        "options": ["Oui c''est une erreur", "Aucun signalement inutile", "On peut être sanctionné"],
        "correctAnswer": "Aucun signalement inutile",
        "explanation": "L''équipe sécurité préférera toujours traiter un faux positif plutôt que de rater un vrai piratage."
      },
      {
        "question": "Qui contacter ?",
        "options": ["La police", "Un collègue aléatoire", "Contacter IT ou RSSI"],
        "correctAnswer": "Contacter IT ou RSSI",
        "explanation": "Utilisez le bouton de signalement dédié, le helpdesk ou appelez le numéro d''urgence interne."
      }
    ],
    "key_messages": [
      "Le temps de réaction est critique.",
      "Mieux vaut signaler trop tôt.",
      "La cybersécurité est collective."
    ]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, json_data = EXCLUDED.json_data;
