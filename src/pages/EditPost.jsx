import {useState} from 'react'
import { useParams } from 'react-router-dom'
import './EditPost.css'
import { supabase } from '../client'

const EditPost = ({data}) => {

    const {id} = useParams()
    const [post, setPost] = useState({id: null, title: "", content: "", image_URL: ""})

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const updatePost = async (event) => {
        event.preventDefault()
        await supabase
            .from('Posts')
            .update({ title: post.title, content: post.content, image_URL: post.image_URL})
            .eq('id', id)

         window.location = "/";
    }

    const deletePost = async (event) => {
        event.preventDefault()

        await supabase
            .from('Posts')
            .delete()
            .eq('id', id)

        window.location = "/";
    }
    return (
        <div>
            <form>
                <label htmlFor="title">Title (Required)</label> <br />
                <input type="text" id="title" name="title" value={post.title} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="content">Content (Optional)</label><br />
                <textarea id="content" name="content" value={post.content} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="image_URL">Image URL (Optional)</label><br />
                <input type="text" id="image_URL" name="image_URL" value={post.image_URL} onChange={handleChange} /><br />
                <br/>

                
                <input type="submit" value="Update Post" onClick={updatePost}/>
                <button className="deleteButton" onClick={deletePost}>Delete</button>
            </form>
        </div>
    )
}

export default EditPost