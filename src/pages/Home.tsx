import { useNavigate } from "react-router"

export function Home() {
    const navigate = useNavigate()

    function navigateToProducts() {
        navigate("/products")
    }

    return(
        <div>
            <h1>Página Home</h1>

            <nav>
                <a href="/products">Produtos</a>
                <a href="/products?category=tv">Categoria</a>

                <button type="button" onClick={ navigateToProducts }>
                    Ver produtos
                </button>
            </nav>
        </div>
    )
}