import './Repos.css'
import Repo from './Repo'

 let repos = await fetch('https://api.github.com/users/akanksh-ch/repos?sort=pushed&per_page=100').then(data => data.json())

export default function Repos() {
    return <main>
    <h2 className='prompt'>ls -t ~/repos</h2>
    <ul className='repos'>
        {repos.map(repo => (<li key={repo.id}>
            <Repo json_data={repo} />
        </li>))}
    </ul>
    </main>
}
