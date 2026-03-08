import LikeButton from "./like-button";
import RootLayout from "./layout";

function Header(props) {
    return <h1>{props.title}</h1>;
}

export default function HomePage() {
    const names = ['Alice', 'Bob', 'Charlie'];

    return (
        <RootLayout>
            <Header title="Develop. Preview. Ship. 🚀" />
            <p>Welcome to the homepage!</p>
            <ul>
                {names.map((name, index) => (
                <li key={index}>{name}</li>
                ))}
            </ul>
            <LikeButton />
        </RootLayout>
    );
}