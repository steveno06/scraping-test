import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

type Listing = {
  id: string | number
  title: string
}

export default async function Home() {
  const supabase = createClient(
    'https://fjywbtzthogtlqhktcme.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeXdidHp0aG9ndGxxaGt0Y21lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ4MzM5NjAsImV4cCI6MjA2MDQwOTk2MH0.Nosm55eZCkrPhwkXyKcJwvmMhDSpvkaHM0ifTRxyZLM'
  )

  const { data, error } = await supabase.from('Listings').select('id, title')

  if (error) {
    return <div>Failed to load listings.</div>
  }

  return (
    <div>
      <h1>Hello World</h1>
      {data?.map((listing: Listing) => (
        <div key={listing.id}>{listing.title}</div>
      ))}
    </div>
  );
}
