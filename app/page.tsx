"use client"
import { useSession } from "@/lib/auth-client";
import Wrapper from "./components/Wrapper";
import ProductOverview from "./components/ProductOverview";
import CategoryChart from "./components/CategoryChart";
import RecentTransactions from "./components/RecentTransactions";
import StockSummaryTable from "./components/StockSummaryTable";


export default function Home() {

  const { data: session } = useSession()
  const email = session?.user?.email as string


  return (
    <Wrapper>
      <div className="flex flex-col md:flex-row">
        <div className="md:w-2/3">
          <ProductOverview email={email} />
          <CategoryChart email={email} />
          <RecentTransactions email={email} />
        </div>
        <div className="md:ml-4 md:mt-0 mt-4 md:w-1/3">
          <StockSummaryTable email={email} />
        </div>
      </div>
    </Wrapper>
  );
}
