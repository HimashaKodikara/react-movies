export default function Expression() {
    const subtext= 'This is my subtext';
    const reactLogoUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/862px-React-icon.svg.png';
    const duplicate = (value: number) => value * 2;
    
    return( 
      <>
          <h1>Expression example</h1>
          <h2>{subtext.toUpperCase()}</h2>
          <h3>The double of 3 is equal to {duplicate(3)}</h3>
          <img src={reactLogoUrl} alt="react logo"/>
        </>
    )
}
