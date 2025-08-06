import { useState, useEffect } from 'react'
import Card from '../components/Card'
import { supabase } from '../client'


const ReadPosts = (props) => {

    const [posts, setPosts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('created_at');

    useEffect(() => {
        const fetchPosts = async () => {
            const {data} = await supabase
            .from('Posts')
            .select()
            .order(sortBy, { ascending: sortBy === 'created_at' });
            
            setPosts(data)
        }
        fetchPosts()
    }, [sortBy])
    
    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="ReadPosts">
            
                <input
                  type="text"
                  placeholder="Search by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ padding: '8px', marginRight: '12px', width: '200px' }}
                />
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ padding: '8px' }}
                >
                    <option value="created_at">Sort by Creation Time</option>
                    <option value="upvote">Sort by Upvotes</option>
                </select>
                
            {
                filteredPosts && filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => 
                    <Card 
                      key={post.id}
                      id={post.id} 
                      title={post.title}
                      content={post.content}
                      image_URL={post.image_URL}
                      created_at={post.created_at}
                      upvote={post.upvote}
                    />
                  )
                ) : (<h2>{'No Posts Yet 😞'}</h2>)
        }
 
        </div>  
)
}

export default ReadPosts