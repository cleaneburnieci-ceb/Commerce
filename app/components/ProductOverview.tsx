import { ProductOverviewStats } from '@/type'
import React, { useEffect, useState } from 'react'
import { getProductOverviewStats } from '../actions'
import { Box, DollarSign, ShoppingCart, Tag, TrendingUp, Wallet } from 'lucide-react'

const ProductOverview = ({ email }: { email: string }) => {
    const [stats, setStats] = useState<ProductOverviewStats | null>(null)

    const fetchStats = async () => {
        try {
            if (email) {
                const result = await getProductOverviewStats(email)
                if (result) {
                    setStats(result)
                }
            }
        } catch (error) {
            console.error(error)
        }
    }

    function formatNumber(value: unknown): string {
        const num = Number(value || 0);
        if (isNaN(num)) return "0";
        return num.toLocaleString('fr-FR');
    }


    useEffect(() => {
        if (email)
            fetchStats()
    }, [email])

    return (
        <div>
            {stats ? (
                <div className='grid grid-cols-2 lg:grid-cols-3 gap-4'>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Produits en stock</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value'>{stats.totalProducts}</div>
                            <div className='bg-primary/25 p-3 rounded-full'>
                                <Box className='w-5 h-5 text-primary text-3xl' />
                            </div>
                        </div>
                    </div>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Catégories</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value'>{stats.totalCategories}</div>
                            <div className='bg-primary/25 p-3 rounded-full'>
                                <Tag className='w-5 h-5 text-primary text-3xl' />
                            </div>
                        </div>
                    </div>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Transactions</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value'>{stats.totalTransactions}</div>
                            <div className='bg-primary/25 p-3 rounded-full'>
                                <ShoppingCart className='w-5 h-5 text-primary text-3xl' />
                            </div>
                        </div>
                    </div>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Valeur du stock</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value text-xl md:text-2xl'>{formatNumber(stats.stockValue)} FCFA</div>
                            <div className='bg-primary/25 p-3 rounded-full'>
                                <DollarSign className='w-5 h-5 text-primary text-3xl' />
                            </div>
                        </div>
                    </div>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Total Ventes</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value text-xl md:text-2xl'>{formatNumber(stats.totalSales)} FCFA</div>
                            <div className='bg-success/25 p-3 rounded-full'>
                                <TrendingUp className='w-5 h-5 text-success text-3xl' />
                            </div>
                        </div>
                    </div>

                    <div className='border-2 p-4 border-base-200 rounded-3xl'>
                        <p className='stat-title'>Total Dépenses</p>
                        <div className='flex justify-between items-center'>
                            <div className='stat-value text-xl md:text-2xl'>{formatNumber(stats.totalExpenses)} FCFA</div>
                            <div className='bg-error/25 p-3 rounded-full'>
                                <Wallet className='w-5 h-5 text-error text-3xl' />
                            </div>
                        </div>
                    </div>

                </div>
            ) : (
                <div className='flex justify-center items-center w-full'>
                    <span className="loading loading-spinner loading-xl"></span>
                </div>
            )}
        </div>
    )
}

export default ProductOverview
