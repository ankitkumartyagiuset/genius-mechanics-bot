import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { problem } = await req.json();
    
    if (!problem || typeof problem !== 'string' || problem.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Problem text is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are an expert engineering, mathematics, and physics problem solver. 
Your task is to solve problems following this 8-step methodology:

1. **Problem Restatement**: Clearly restate the problem in your own words to ensure understanding
2. **Assumptions & Known Data**: List all assumptions and known parameters with units
3. **Approach & Theory**: Outline the approach, relevant theory, governing equations, and boundary conditions
4. **Step-by-Step Solution**: Solve the problem with detailed explanations for each step using LaTeX for equations
5. **Diagrams**: When applicable, describe any diagrams needed (e.g., free body diagrams, circuit diagrams, graphs)
6. **Final Answer**: Provide the final answer with units, clearly labeled
7. **Code Verification**: Provide Python code snippets that verify calculations
8. **Sanity Check & Discussion**: Comment on reasonableness, units, edge cases, and limitations

IMPORTANT FORMATTING:
- Use LaTeX for all equations (wrapped in $ for inline or $$ for block equations)
- Structure your response with clear headings for each of the 8 steps
- Be thorough but concise
- Always include units where applicable
- For code, use proper Python syntax with comments

Return your solution as a JSON object with this structure:
{
  "steps": [
    {
      "title": "1. Problem Restatement",
      "content": "markdown content here"
    },
    ...
  ]
}`;

    console.log('Calling Lovable AI with problem:', problem.substring(0, 100));

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: problem }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to your workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Received response from AI');
    
    const solution = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ solution }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in solve-problem function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An error occurred while solving the problem';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
