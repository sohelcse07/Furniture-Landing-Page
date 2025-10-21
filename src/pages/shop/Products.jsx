import React from 'react'
import { products } from '../../utils/products'
import ProductsCard from './ProductsCard'
import AroImg from '../../assets/aro.png'


function Products({ headline }) {
    const categories = ["Chair", "Beds", "Sofa", "Lamp"]
    const [selectedCategory, setSelectedCategory] = React.useState("Chair");
    const [visibleProducts, setVisibleProducts] = React.useState(4);
    const filteredProducts = products.filter(product => product.category === selectedCategory);

    const loadMoreProducts = () => {
        setVisibleProducts((prevVisibleProducts) => prevVisibleProducts + 4);
    }
    return (
        <div>
            <div className='max-w-screen-2xl container mx-auto py-6 px-4'>
                <h2 className='text-4xl font-bold text-center my-8'>{headline}</h2>
                <div className='bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16'>
                    <div className='flex flex-col sm:flex-row items-center md:justify-between justify-between gap-4'>
                      {
                        categories.map((category, index) => (
                            <button onClick={() =>
                            {setSelectedCategory(category)
                            setVisibleProducts(4)
                            }
                            } key={index} className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-primary hover:text-white transition-colors ${selectedCategory === category ? 'bg-white text-primary' : 'text-black'}`}>{category}</button>
                        ))
                      }
                    </div>
                    
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                        {
                            filteredProducts.slice(0,visibleProducts).map((product, index) => (
                                <ProductsCard key={index} product={product} />
                            ))
                        }
                    </div>
                    {visibleProducts < filteredProducts.length && (
                        <div className='flex justify-center items-center mt-8'>
                            <button className='text-base font-semibold text-primary flex items-center gap-1' onClick={loadMoreProducts}>View More<img src={AroImg} alt="" /></button>
                        </div>
                    )}
            </div>
        </div>
    )
}

export default Products
