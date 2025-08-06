import { useState } from 'react'
import './CreatePost.css'
import { supabase } from '../client'

const CreatePost = () => {

    const [post, setPost] = useState({title: "", content: "", image_URL: ""})

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const createPost = async (event) => {
        event.preventDefault();

        await supabase
         .from('Posts')
         .insert({title: post.title, content: post.content, image_URL: post.image_URL})
         .select();

        window.location = "/";
    }

    return (
        <div>
            <form>
                <label htmlFor="title">Title (Required)</label> <br />
                <input type="text" id="title" name="title" onChange={handleChange}/><br />
                <br/>

                <label htmlFor="content">Content (Optional)</label><br />
                <textarea id="content" name="content" onChange={handleChange} /><br />
                <br/>

                <label htmlFor="image_URL">Image URL (Optional)</label><br />
                <input type="text" id="image_URL" name="image_URL" onChange={handleChange} /><br />
                <br/>


                <input type="submit" value="Submit" onClick={createPost} disabled={!post.title}
                    style={{
                        backgroundColor: !post.title ? 'grey' : '#007bff',
                        color: 'white',
                        cursor: !post.title ? 'not-allowed' : 'pointer'
                    }}
                />
            </form>
        </div>
    )
}

export default CreatePost