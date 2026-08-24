type Props = {
    className?: string;
}

function Logo({className=""}:Props) {
    return (
        <h1 className={`text-2xl font-semibold dark:text-(--zd5-color) text-(--zd6-color) tracking-tight ${className}`}>
          Desk<span className="text-(--zd11-color) font-light">Lio</span>
        </h1>
    )
}

export default Logo
