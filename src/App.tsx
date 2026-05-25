import styled from "styled-components";
import Greetings from "./Greetings";

const Title = styled.h1`
  font-size: 36px;
  color: darkblue;
`;

const Container = styled.div`
  padding: 20px;
  font-family: Arial;
`;

const Image = styled.img`
  width: 200px;
  margin: 10px;
`;

export default function App() {
  return (
    <Container>
      <Title>My React Project</Title>

      <h2>About Me</h2>
      <p>I am learning React step by step.</p>

      <h2>Hobbies</h2>
      <p>Coding, music, reading.</p>

      <Greetings />

      <h2>Unordered List</h2>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>

      <h2>Ordered List</h2>
      <ol>
        <li>Step 1</li>
        <li>Step 2</li>
        <li>Step 3</li>
      </ol>

      <h2>Images</h2>

      <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" />
    </Container>
  );
}