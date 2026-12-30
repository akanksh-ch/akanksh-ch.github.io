import './Repos.css'
import Repo from './Repo'

 let repos = await fetch('https://api.github.com/users/akanksh-ch/repos').then(data => data.json())

export default function Repos() {
    return <main>
    <h2 className='prompt'>ls ~/repos</h2>
    <ul className='repos'>
        {repos.map(repo => (<li key={repo.id}>
            <Repo json_data={repo} />
        </li>))}
    </ul>
    </main>
}
