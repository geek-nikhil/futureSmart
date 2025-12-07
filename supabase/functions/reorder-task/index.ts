import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        )

        const { items } = await req.json() // Expects array of { id, position, column_id }

        if (items && Array.isArray(items)) {
            // Use Promise.all to run updates in parallel
            // This avoids "upsert trying to insert partial record" issue
            await Promise.all(items.map(async (item) => {
                await supabase
                    .from('tasks')
                    .update({
                        position: item.position,
                        column_id: item.column_id
                    })
                    .eq('id', item.id)
            }))

            return new Response(JSON.stringify({ success: true }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            })
        }

        throw new Error('Invalid payload')

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
        })
    }
})
