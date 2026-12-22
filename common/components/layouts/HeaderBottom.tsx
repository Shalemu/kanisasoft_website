import React from 'react'
import SearchSection from './SearchSection'
import Link from 'next/link'
import CartSection from '@/common/components/layouts/CartSection'
import Navigation from '@/common/components/layouts/Navigation'

const HeaderBottom = () => {
    return (
        <>
            <div className="w-full h-16 bg-[#334155] items-center gap-20 inline-flex sticky top-0 z-50">
                <Link href="/" className='cursor-pointer ml-16 flex items-center shrink-0'>
                    <img
                        className="h-10 w-auto max-w-[160px] object-contain"
                        src="/assets/img/logo/logo.png"
                        alt="Logo"
                    />
                </Link>
                <SearchSection />
                <CartSection />
            </div>
            <Navigation />
        </>
    )
}

export default HeaderBottom