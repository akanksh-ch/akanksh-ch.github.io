import './Profile.css'

export default function Profile() {
    return <header>
        <h2 className='prompt'>whoami</h2>
        <div className='profile'>
            <img src='https://github.com/akanksh-ch.png' alt='Profile Picture' width='460' height='460'></img>
            <div>
                <h1>Akanksh Chitimalla<span className='cursor' aria-hidden='true'></span></h1>
                <p>I'm an aspiring software developer!</p>
                <p><a href='https://github.com/akanksh-ch'>{'\uf09b'} github.com/akanksh-ch</a></p>
            </div>
        </div>
    </header>
}
