from supabase import create_client, Client
from e_var import SUPABASE_URL, SUPABASE_S_KEY

supabase: Client = create_client(supabase_url=SUPABASE_URL, supabase_key=SUPABASE_S_KEY)