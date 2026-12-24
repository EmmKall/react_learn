import type { CSSProperties } from "react";

export function MyAwesomeApp() {
  
  const name: string = 'Emmanuel';
  const lastName: string = 'Calderón';

  const favoriteGames: string[] = ['The Legend of Zelda', 'Super Mario', 'Metroid'];

  const myStyles: CSSProperties = {
    background: '#204eb1',
    color: '#FFFFFF'
  };

  return (
    <>
      <h1 style={myStyles}>Hello React</h1>
      <p>Hello {name} {lastName}</p>
      <ul>
        {favoriteGames.map(game => (
          <li key={game}>{game}</li>
        ))}
      </ul>
    </>
  )
}

// export const MyAwesomeApp = () => {
//   return (
//     <>
//       <h1>Hello React</h1>
//       <p>Hello Emmanuel</p>
//     </>
//   )
// };
