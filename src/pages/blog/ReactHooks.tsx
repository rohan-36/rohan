
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

export default function ReactHooks() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <Link 
          to="/blogs" 
          className="inline-flex items-center text-accent hover:text-accent/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
        
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <img 
              src="https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Understanding React Hooks"
              className="w-full h-64 md:h-96 object-cover rounded-xl mb-6"
            />
            
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>April 20, 2023</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>Rohan S M</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag className="w-4 h-4" />
                <span>React</span>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold mb-4">Understanding React Hooks</h1>
            <p className="text-xl text-muted-foreground">React Hooks have revolutionized the way we write React components. Let's dive into what makes them so powerful.</p>
          </header>
          
          <div className="prose prose-lg max-w-none">
            <p>React Hooks were introduced in React 16.8 and have fundamentally changed how we write React applications. They allow you to use state and other React features in functional components, eliminating the need for class components in most cases.</p>
            
            <h2>What Are React Hooks?</h2>
            <p>Hooks are functions that let you "hook into" React state and lifecycle features from functional components. They follow a naming convention of starting with "use" and can only be called at the top level of React functions.</p>
            
            <h2>The Most Common Hooks</h2>
            
            <h3>useState</h3>
            <p>The useState hook allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update it.</p>
            
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto">
              <code>{`const [count, setCount] = useState(0);

const increment = () => {
  setCount(count + 1);
};`}</code>
            </pre>
            
            <h3>useEffect</h3>
            <p>useEffect lets you perform side effects in functional components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined in class components.</p>
            
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto">
              <code>{`useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);`}</code>
            </pre>
            
            <h3>useContext</h3>
            <p>useContext allows you to consume context values without wrapping your component in a Context.Consumer. It makes your code cleaner and more readable.</p>
            
            <h2>Rules of Hooks</h2>
            <p>There are two important rules you must follow when using hooks:</p>
            
            <ol>
              <li><strong>Only call hooks at the top level:</strong> Don't call hooks inside loops, conditions, or nested functions.</li>
              <li><strong>Only call hooks from React functions:</strong> Call them from React functional components or custom hooks.</li>
            </ol>
            
            <h2>Custom Hooks</h2>
            <p>One of the most powerful features of hooks is the ability to create custom hooks. Custom hooks are JavaScript functions that start with "use" and can call other hooks.</p>
            
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto">
              <code>{`function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}`}</code>
            </pre>
            
            <h2>Benefits of Using Hooks</h2>
            <ul>
              <li><strong>Simpler code:</strong> Functional components are generally easier to read and write</li>
              <li><strong>Better code reuse:</strong> Custom hooks make it easy to share stateful logic</li>
              <li><strong>Smaller bundle size:</strong> Functional components can be optimized better by bundlers</li>
              <li><strong>Easier testing:</strong> Functional components are easier to test than class components</li>
            </ul>
            
            <h2>Common Pitfalls</h2>
            <p>While hooks are powerful, there are some common mistakes to avoid:</p>
            
            <ul>
              <li>Forgetting dependency arrays in useEffect</li>
              <li>Creating infinite loops with useEffect</li>
              <li>Not following the rules of hooks</li>
              <li>Overusing useState when useReducer would be better</li>
            </ul>
            
            <h2>Conclusion</h2>
            <p>React Hooks have made functional components more powerful and flexible. They provide a cleaner way to manage state and side effects, making your React applications more maintainable and easier to understand. Start with the basic hooks and gradually explore more advanced patterns as you become comfortable with the concept.</p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-secondary rounded-full text-sm font-medium">#react</span>
              <span className="px-3 py-1 bg-secondary rounded-full text-sm font-medium">#hooks</span>
              <span className="px-3 py-1 bg-secondary rounded-full text-sm font-medium">#javascript</span>
              <span className="px-3 py-1 bg-secondary rounded-full text-sm font-medium">#frontend</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
