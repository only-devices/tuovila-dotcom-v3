import { createClient } from '@supabase/supabase-js';

/**
 * Fetches Unquotes from the Supabase database and returns them in a structured format.
 * 
 * @returns {Promise<Array>} A promise that resolves to an array of Unquotes with authors and sources.
 **/

export default async function() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    
    const { data, error } = await supabase.rpc('get_random_unquote');

    if (error) {
      console.error("Error fetching unquotes:", error);
      return [];
    }
    // Retrieve real author ID
    //const realAuthor = data.unquote.id

    // Retrieve fake author

    // Retrieve real author

    // Add all values to unquotes object
    const unquotes = data.map(unquote => ({
      unquote: unquote.unquote
    }));
    
    return unquotes;
  } catch (err) {
    console.error("Error fetching Unquotes:", err);
    return [];
  }
};
