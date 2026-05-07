import Item from "./Item"

function List() {
    return (
        <>
            <h1>Minha Lista</h1>
            <ul>
                <Item marca="Ferrari" ano_lancamento={1947} />
                <Item marca="Fiat"ano_lancamento={1976} />
                <Item marca="Nissan"ano_lancamento={1911} />
                <Item marca="Mercedes"ano_lancamento={1926} />
            </ul>
        </>
    )
}

export default List 