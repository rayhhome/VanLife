import clsx from 'clsx';

export default function Header({ children }) {
    
    return (
        <header className="regular-header">
            {children[0]}
            <nav className="header-nav">
                <ul className="nav-ul">
                    {...children.slice(1).map(elem => {
                        return <li key={elem.id} className="nav-li">{elem}</li>
                    })}
                </ul>
            </nav>
        </header>
    )
}