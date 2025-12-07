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

        const { title, column_id, description, priority } = await req.json()

        if (!title || !column_id) {
            throw new Error('Missing title or column_id')
        }

        // Get max position to append
        const { data: maxPosData } = await supabase
            .from('tasks')
            .select('position')
            .eq('column_id', column_id)
            .order('position', { ascending: false })
            .limit(1)
            .single()

        const position = (maxPosData?.position ?? -1) + 1

        const { data, error } = await supabase
            .from('tasks')
            .insert([
                { title, column_id, position, description, priority }
            ])
            .select()
            .single()

        if (error) throw error

        return new Response(JSON.stringify(data), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 200,
        })
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
        })
    }
})
