
type HeadtxtProp = {
    gap?:string;
    text1:string;
    text2?:string;
    fontWeight?:string;
    className?:string;
}

function Headline({gap, text1 = "Exa", text2 = "mple", fontWeight = "300" , className}: HeadtxtProp) {

    return (
        <h1
            className={`flex items-baseline text-xl text-(--zd6-color) dark:text-(--zd5-color) ${className}`}
            style={{ gap: gap ? `${Number(gap) * 0.25}rem` : undefined }}
        >
            <span>{text1}</span>
            <span className="text-(--zd11-color)" style={{ fontWeight }}>{text2}</span>
        </h1>
    )
}

export default Headline
