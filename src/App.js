import { useState } from 'react';

export default function MyApp() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    function ButtonText({count}) {
        if (count === 1) {
            return (<>
                <button onClick={handleClick}>{count} monkey</button>
            </>);
        } else {
            return (<>
                <button onClick={handleClick}>{count} monkeys</button>
            </>);
        }
    }

    function MonkeyFace() {
        if (count >= 400) {
            return (<>
                <img src="bunda.png" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (300 <= count) {
            return (<>
                <img src="joymonkey.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (250 <= count) {
            return (<>
                <img src="monkeyspin.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (200 <= count) {
            return (<>
                <img src="victorymonkey.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (150 <= count) {
            return (<>
                <img src="monkeyspin.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (100 <= count) {
            return (<>
                <img src="smilemonkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (50 <= count) {
            return (<>
                <img src="monkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
        else {
            return (<>
                <img src="neutralmonkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
    }

        return (
            <>
                <h1>MONKEY CLICKER!!!!</h1>
                <div className="monkeyFace">
                    <MonkeyFace/>
                    <br/>
                    <ButtonText count={count}/>
                </div>
                <div className="monkeyShop">
                    <button>SHOP!!!!</button>
                </div>
            </>
        );
}