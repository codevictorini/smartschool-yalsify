-- Alle bots worden Rossi (naam, profielfoto en banner).
-- Doe dit EERST in Supabase > Storage (de buckets zijn al publiek):
--   1. Bucket "yalsify-chat-avatars": maak map "bots" en upload daarin rossi-avatar.png
--   2. Bucket "yalsify-chat-banners": maak map "bots" en upload daarin rossi-banner.png
-- Draai daarna dit script eenmalig in Supabase > SQL Editor.
update public.chat_bot_profiles
set nickname = 'Rossi',
    avatar_path = 'bots/rossi-avatar.png',
    banner_path = 'bots/rossi-banner.png',
    updated_at = now()
where bot_key in ('system', 'counting');
