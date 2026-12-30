import './Repo.css'

const languageIcons = {
    C: '\ue61e',
    CSS: '\ue749',
    Dockerfile: '\uf308',
    GDScript: '\ue65f',
    HTML: '\ue736',
    Java: '\ue738',
    JavaScript: '\ue74e',
    Python: '\ue73c',
    TypeScript: '\ue628',
    Vue: '\ue6a0',
}

export default function Repo({json_data}) {
    const { html_url, name, description, language, stargazers_count, fork } = json_data

    return <div className='repo'>
        <a href={html_url}>
            <span {...(fork ? { role: 'img', 'aria-label': 'Fork:' } : { 'aria-hidden': true })}>{fork ? '\uf402' : '\uf07b'}</span> {name}
        </a>
        <p>{description}</p>
        <footer>
            <span>{language && `${languageIcons[language] ?? '\uf121'} ${language}`}</span>
            {stargazers_count > 0 && <span><span role='img' aria-label='Stars:'>{'\uf005'}</span> {stargazers_count}</span>}
        </footer>
    </div>
}
