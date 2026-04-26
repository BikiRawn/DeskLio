import type {ReactNode} from 'react'
import { GridBackgroundDemo } from './GridBackground';
 
interface Props {
    children: ReactNode;
    classname?:string;
}

function Container({children, classname=''}: Props) {

    return (
        <GridBackgroundDemo>
            <div className={`relative font-one w-full h-full ${classname}`}>
                {children}
            </div>
        </GridBackgroundDemo>
    )
}

export default Container
