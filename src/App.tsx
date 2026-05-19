import { Button } from "@/components/ui/button";

function App() {

  const handleClick = () => {
    console.log("Hello World");
  }

  return (
    <Button onClick={handleClick} size="lg" variant="outline">Button</Button>
  )
}

export default App
