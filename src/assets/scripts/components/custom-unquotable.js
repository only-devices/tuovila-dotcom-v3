const { createClient } = require('@supabase/supabase-js');
import { createClient } from '@supabase/supabase-js';

/**
 * Fetches quotes from the Supabase database and returns them in a structured format.
 * 
 * @returns {Promise<Array>} A promise that resolves to an array of quotes with authors and sources.
 **/
export default async function() {
  const supabaseUrl = process.env.SUPABASE_URL; // Get from environment variables
  const supabaseKey = process.env.SUPABASE_ANON_KEY; // Get from environment variables
  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase URL and Key must be provided as environment variables.");
  }
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await supabase
    .from('quotes')
    .select('quote, source, authors(name)'); // Join and select specific fields

  if (error) {
    console.error("Error fetching quotes:", error);
    return []; // Return an empty array in case of error
  }

  // Restructure the data (Important for 11ty templating)
  const quotesWithAuthor = data.map(quote => ({
    quote: quote.quote,
    author: quote.authors.name, // Access author name from the joined table
    source: quote.source
  }));

  return quotesWithAuthor;
};
