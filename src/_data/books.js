import dotenv from 'dotenv';
dotenv.config();

export default async function() {

  const hardcoverApiKey = process.env.HARDCOVER_API_KEY;
  if (!hardcoverApiKey) {
    throw new Error('hardcoverApiKey is not defined in the .env file');
  }

  const query = `
{
  me {
    user_books(
      where: {status_id: {_eq: 3}, last_read_date: {_is_null: false}}
      order_by: {last_read_date: desc}
    ) {
      rating
      book {
        contributions {
          author {
            name
            slug
          }
        }
        image {
          url
        }
        slug
        title
        images {
          url
        }
      }
    }
  }
}`;

  try {
    
    const response = await fetch('https://api.hardcover.app/v1/graphql', {
      headers: {
        'content-type': 'application/json',
        authorization: hardcoverApiKey,
      },
      body: JSON.stringify({ query }),
      method: 'POST',
    });
    
    if (!response.ok) {
      const errorData = await response.json(); // Try to get error details from the API
      console.error("Hardcover API Error:", response.status, errorData);
      return []; // Return empty array on error
    }

    const { data } = await response.json();
    
    const books = data.me[0].user_books.slice(0, 10).map(el => ({
      title: el.book.title,
      contributors: el.book.contributions,
      rating: el.rating || 'N/A',
      image: el.book.images?.[0]?.url || el.book.image?.url || '',
      bookUrl: 'https://hardcover.app/books/' + el.book.slug,
      review: el.review_raw,
    }));

        return books
    } catch (error) {
        console.error('Error fetching books:', error);
    }
}