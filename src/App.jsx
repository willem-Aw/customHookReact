import './App.css'
import { useToggle } from './hooks/UseCheckbox'
import { useIncrement } from './hooks/UseIncrement'
import { useState } from 'react';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { Input } from './components/Input';
import { useFetch } from './hooks/useFetch';


function App() {

  const [checked, toggleChecked] = useToggle();
  const [count, increment, decrement] = useIncrement({ base: 0, min: -10, max: 10, step: 2 });
  const [title, setTitle] = useState("");
  useDocumentTitle(title ? `Edit ${title}` : false);

  const { loading, data, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=10&delay=12000');
  // const {data} = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=10&delay=2000');

  return (
    <>
      <h1>Custom hook learning</h1>
      <input type="checkbox" value={checked} onChange={toggleChecked} />
      {checked ? 'checked' : 'not checked'}

      <hr />

      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={decrement}>Decrement</button>
        <span>{count}</span>
        <button onClick={increment}>Increment</button>
      </div>

      <hr />
      <Input type="text" placeholder="Document title" value={title} onChange={setTitle} />
      <hr />
      <hr />
      <h2>Fetch posts</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>There was an error</p>}
      {<ul>
        {data?.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>}
    </>
  )
}

export default App