import { Broadcum } from '@/common/components/layouts/Broadcrum'
import Footer from '@/common/components/layouts/Footer'
import HeaderBottom from '@/common/components/layouts/HeaderBottom'
import HeaderTop from '@/common/components/layouts/HeaderTop'
import ProductDetails from '@/modules/products/components/ProductDetails'
import { PRODUCTS } from '@/common/constant/products'
import React from 'react'

// Static export: pre-build one page per product
export function generateStaticParams() {
    return PRODUCTS.map((p) => ({ id: String(p.id) }))
}

const ProductDetail = () => {
    return (
        <main className="bg-white">
            <HeaderTop />
            <HeaderBottom />
            <Broadcum />
            <ProductDetails />
            <Footer />
        </main>
    )
}

export default ProductDetail