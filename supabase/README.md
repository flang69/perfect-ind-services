# Supabase enquiry storage setup

The site stores valid contact-form enquiries and travel/wooden-box calculator quote requests in `public.enquiries` through a server-only API route. Both contact-form delivery options attempt to save a copy first. Calculator quote buttons also save their estimate before opening WhatsApp. The WhatsApp option opens a prefilled message; the customer still taps **Send** in WhatsApp. The Supabase service-role key stays on the server and is never sent to the browser.

Every row keeps the original requirement message, customer contact details when provided, selected service, source, delivery channel, and calculator inputs in `quote_details`. Calculator-only rows have no name, email, or phone because those fields are not requested in the calculators. A server-side keyword pass adds `requirement_tags` and a `requirement_analysis` JSON object with matching locations, dimensions, quantity, budget, trip duration/distance, and an urgency hint when those values appear in the message. This is a rule-based aid; review the original message before quoting or making a decision.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`migrations/202604130001_create_enquiries.sql`](migrations/202604130001_create_enquiries.sql).
3. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` to your project URL and set `SUPABASE_SERVICE_ROLE_KEY` to the server-side service role/secret key from the Supabase API settings.
4. Restart `npm run dev`.
5. Submit the Contact form or a calculator quote and confirm the row appears in **Table Editor → enquiries**. Check `source`, `channel`, `quote_details`, `requirement_tags`, and `requirement_analysis`. The `enquiry_service_insights` view groups enquiry counts, urgent counts, latest enquiry time, and tags by service.

Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `NEXT_PUBLIC_`, commit it, or share it in chat. The key bypasses row-level security. The SQL migration enables RLS and grants table access only to the server-side service role; the public browser receives no database key.

Example queries in the Supabase SQL Editor:

```sql
select service, enquiry_count, urgent_count, latest_enquiry_at, requirement_tags
from public.enquiry_service_insights
order by enquiry_count desc;

select created_at, service, name, requirement_tags, requirement_analysis, message
from public.enquiries
order by created_at desc;
```
