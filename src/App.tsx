import { useState, useEffect } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import Auth from "./auth/Auth";
import AddTransactionModal from "./features/transactions/AddTransactionModal";
import BusinessCard from "./components/BusinessCard";
import SummaryCard from "./components/SummaryCard";
import TransactionList from "./components/TransactionList";
import MonthSelector from "./components/MonthSelector";
import TransactionFilters from "./components/TransactionFilters";
import TransactionSortMenu from "./components/TransactionSortMenu";
import IncomeExpenseChart from "./components/IncomeExpenseChart";
import AddBusinessModal from "./features/businesses/AddBusinessModal";
import EmptyBusinessState from "./components/EmptyBusinessState";
import AddBusinessCard from "./components/AddBusinessCard";
import LoadingScreen from "./components/LoadingScreen";
import ProfileDropdown from "./components/ProfileDropdown";
import Toast, { type ToastType } from "./components/Toast";
import DeleteBusinessModal from "./features/businesses/DeleteBusinessModal";
import type { NewBusiness } from "./types/business";
import type {
  Transaction,
  TransactionType,
  TransactionCategory,
  TransactionSortOption,
} from "./types/transactions";
import type { Business } from "./types/business";
import type { Profile } from "./types/profiles";
import {
  getMonthlyTransactions,
  filterTransactions,
  sortTransactions,
  calculateIncome,
  calculateExpenses,
  calculateProfit,
  calculateProfitChange,
  exportTransactionsToCsv,
} from "./utils/transactionUtils";
import { getPreviousMonth } from "./utils/dateUtils";
import {
  getBusinesses,
  addBusiness,
  updateBusiness,
  deleteBusiness,
} from "./features/businesses/businessService";
import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "./features/transactions/transactionService";
import { getProfile } from "./features/profiles/profileService";
import { useMonthNavigation } from "./hooks/useMonthNavigation";
import "./App.css";

/**
 * Main application component for BizTrack.
 *
 * Manages authentication, dashboard data, business and transaction
 * operations, and the state used by the dashboard.
 *
 * Displays the authentication screen when the user is signed out
 * and the financial dashboard when the user is authenticated.
 */
function App() {
  // Authentication and dashboard data
  const [session, setSession] = useState<Session | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [isBusinessModalOpen, setIsBusinessModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [businessToDelete, setBusinessToDelete] = useState<Business | null>(
    null,
  );

  const [isDeletingBusiness, setIsDeletingBusiness] = useState(false);

  const [selectedBusiness, setSelectedBusiness] =
    useState<string>("All Businesses");

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedType, setSelectedType] = useState<TransactionType | "all">(
    "all",
  );

  const [selectedCategory, setSelectedCategory] = useState<
    TransactionCategory | "all"
  >("all");

  const [selectedSort, setSelectedSort] =
    useState<TransactionSortOption>("newest");

  // Dashboard notification state
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const { selectedMonth, handlePreviousMonth, handleNextMonth } =
    useMonthNavigation();

  // Get transactions for the selected business or all businesses.
  const businessTransactions =
    selectedBusiness === "All Businesses"
      ? transactions
      : transactions.filter(
          (transaction) => transaction.business_id === selectedBusiness,
        );

  // Restrict the selected business's transactions to the selected month.
  const monthlyTransactions = getMonthlyTransactions(
    businessTransactions,
    selectedMonth,
  );

  const selectedDate = new Date(`${selectedMonth}-01`);

  const daysInMonth = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth() + 1,
    0,
  ).getDate();

  // Prepare daily income and expense totals for the monthly chart.
  const chartData = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;

    const dailyTransactions = monthlyTransactions.filter(
      (transaction) => Number(transaction.date.split("-")[2]) === day,
    );

    return {
      day: String(day),
      income: dailyTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0),

      expenses: dailyTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0),
    };
  });

  // Filter monthly transactions using the selected search and filter options.
  const filteredTransactions = filterTransactions(
    monthlyTransactions,
    searchTerm,
    selectedType,
    selectedCategory,
  );

  // Sort the filtered transactions using the selected sorting option.
  const sortedTransactions = sortTransactions(
    filteredTransactions,
    selectedSort,
  );

  // Calculate selected month's financial summary
  const monthlyIncome = calculateIncome(monthlyTransactions);

  const monthlyExpenses = calculateExpenses(monthlyTransactions);

  const monthlyProfit = calculateProfit(monthlyIncome, monthlyExpenses);

  // Get the previous calendar month
  const previousMonth = getPreviousMonth(selectedMonth);

  const previousMonthTransactions = getMonthlyTransactions(
    businessTransactions,
    previousMonth,
  );

  // Calculate previous month's profit/loss
  const previousMonthIncome = calculateIncome(previousMonthTransactions);

  const previousMonthExpenses = calculateExpenses(previousMonthTransactions);

  const previousMonthProfit = calculateProfit(
    previousMonthIncome,
    previousMonthExpenses,
  );

  const profitChangePercentage = calculateProfitChange(
    monthlyProfit,
    previousMonthProfit,
  );

  const isProfitImproved = monthlyProfit > previousMonthProfit;
  const isProfitUnchanged = monthlyProfit === previousMonthProfit;

  /**
   * Initializes the user's authentication session and listens
   * for authentication state changes.
   *
   * Clears user-specific dashboard data when the user signs out
   * and unsubscribes from the authentication listener on cleanup.
   */
  useEffect(() => {
    let isActive = true;

    async function initializeAuth() {
      const { data, error } = await supabase.auth.getSession();

      if (!isActive) return;

      if (error) {
        console.error("Failed to retrieve session:", error.message);
      }

      setSession(data.session);
      setIsAuthLoading(false);
    }

    // Retrieve the existing session when the application starts.
    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);

      if (session) {
        setIsDashboardLoading(true);
      } else {
        setBusinesses([]);
        setTransactions([]);
        setProfile(null);
        setIsDashboardLoading(false);
      }
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  /**
   * Loads the authenticated user's dashboard data.
   *
   * Fetches businesses, transactions, and profile information
   * concurrently and updates the dashboard after successful loading.
   *
   * Prevents state updates if the component is no longer active.
   */
  useEffect(() => {
    if (!session) return;

    let isActive = true;

    async function fetchDashboardData() {
      if (!session?.user?.id) {
        return;
      }
      // Maintain a minimum loading duration to avoid a brief loading-screen flash.
      const minimumLoadingTime = new Promise((resolve) => {
        setTimeout(resolve, 800);
      });

      try {
        // Fetch all required dashboard data concurrently.
        const [businessData, transactionData, profileData] = await Promise.all([
          getBusinesses(),
          getTransactions(),
          getProfile(session?.user.id),
        ]);

        await minimumLoadingTime;

        if (isActive) {
          setBusinesses(businessData);
          setTransactions(transactionData);
          setProfile(profileData);
        }
      } catch (error) {
        await minimumLoadingTime;

        if (isActive) {
          console.error("Failed to load dashboard data:", error);

          setToast({
            message: "Failed to load your business data. Please try again.",
            type: "error",
          });
        }
      } finally {
        if (isActive) {
          setIsDashboardLoading(false);
        }
      }
    }

    fetchDashboardData();

    return () => {
      isActive = false;
    };
  }, [session]);

  /**
   * Creates a new business or updates an existing business.
   *
   * Updates the local business list after the database operation
   * succeeds and displays the corresponding notification.
   */
  async function handleSaveBusiness(newBusiness: NewBusiness) {
    try {
      if (editingBusiness) {
        // Update existing business
        const updatedBusiness = await updateBusiness(
          editingBusiness.id,
          newBusiness,
        );

        setBusinesses((currentBusinesses) =>
          currentBusinesses.map((business) =>
            business.id === updatedBusiness.id ? updatedBusiness : business,
          ),
        );

        setToast({
          message: "Business updated successfully!",
          type: "success",
        });
      } else {
        // Add new business
        const createdBusiness = await addBusiness(newBusiness);

        setBusinesses((currentBusinesses) => [
          ...currentBusinesses,
          createdBusiness,
        ]);

        setSelectedBusiness(createdBusiness.id);

        setToast({
          message: "Business added successfully!",
          type: "success",
        });
      }

      setIsBusinessModalOpen(false);
      setEditingBusiness(null);
    } catch (error) {
      console.error("Failed to save business:", error);

      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Failed to save business. Please try again.",
        type: "error",
      });

      throw error;
    }
  }

  /**
   * Deletes the selected business.
   *
   * Prevents deletion while another deletion is in progress.
   * The database also prevents deletion when the business has
   * existing transactions.
   */
  async function handleDeleteBusiness() {
    if (!businessToDelete || isDeletingBusiness) return;

    setIsDeletingBusiness(true);

    try {
      await deleteBusiness(businessToDelete.id);

      setBusinesses((currentBusinesses) =>
        currentBusinesses.filter(
          (business) => business.id !== businessToDelete.id,
        ),
      );

      if (selectedBusiness === businessToDelete.id) {
        setSelectedBusiness("All Businesses");
      }

      setToast({
        message: "Business deleted successfully!",
        type: "success",
      });

      setBusinessToDelete(null);
    } catch (error) {
      console.error("Failed to delete business:", error);

      const errorMessage = error instanceof Error ? error.message : "";

      const hasTransactions =
        errorMessage.includes("foreign key constraint") ||
        errorMessage.includes("violates foreign key");

      setToast({
        message: hasTransactions
          ? "This business has existing transactions. Delete or move those transactions before deleting the business."
          : errorMessage || "Failed to delete business. Please try again.",
        type: "error",
      });
    } finally {
      setIsDeletingBusiness(false);
    }
  }

  /**
   * Creates a new transaction or updates an existing transaction.
   *
   * Synchronizes the local transaction list with the database
   * and displays the operation result.
   */
  async function handleSaveTransaction(
    transaction: Transaction,
  ): Promise<void> {
    try {
      if (editingTransaction) {
        // Update the existing transaction in Supabase
        const updatedTransaction = await updateTransaction(transaction);

        setTransactions((currentTransactions) =>
          currentTransactions.map((item) =>
            item.id === updatedTransaction.id ? updatedTransaction : item,
          ),
        );

        setToast({
          message: "Transaction updated successfully!",
          type: "success",
        });
      } else {
        // Insert a new transaction into Supabase
        const newTransaction = await addTransaction({
          business_id: transaction.business_id,
          type: transaction.type,
          amount: transaction.amount,
          category: transaction.category,
          date: transaction.date,
          description: transaction.description,
        });

        setTransactions((currentTransactions) => [
          ...currentTransactions,
          newTransaction,
        ]);

        setToast({
          message: "Transaction added successfully!",
          type: "success",
        });
      }
    } catch (error) {
      console.error("Failed to save transaction:", error);

      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Failed to save transaction. Please try again.",
        type: "error",
      });

      throw error;
    }
  }

  /**
   * Deletes a transaction from the database.
   *
   * Updates the dashboard transaction list only after
   * the deletion succeeds.
   */
  async function handleDeleteTransaction(id: string): Promise<void> {
    try {
      // Delete the transaction from Supabase
      await deleteTransaction(id);

      // Update the dashboard after successful deletion
      setTransactions((currentTransactions) =>
        currentTransactions.filter((transaction) => transaction.id !== id),
      );

      setToast({
        message: "Transaction deleted successfully!",
        type: "success",
      });
    } catch (error) {
      console.error("Failed to delete transaction:", error);

      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Failed to delete transaction. Please try again.",
        type: "error",
      });
    }
  }

  /**
   * Opens the transaction modal with the selected transaction
   * loaded for editing.
   */
  function handleEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction);
    setIsTransactionModalOpen(true);
  }

  /**
   * Resets all transaction filters to their default values.
   */
  function handleClearFilters() {
    setSearchTerm("");
    setSelectedType("all");
    setSelectedCategory("all");
  }

  /**
   * Dismisses the current notification.
   */
  function handleCloseToast() {
    setToast(null);
  }

  /**
   * Signs out the currently authenticated user through Supabase.
   */
  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error.message);
    }
  }

  // Show a loading screen while the authentication session is being checked.
  if (isAuthLoading) {
    return <LoadingScreen />;
  }

  // Display the authentication screen when no user is signed in.
  if (!session) {
    return <Auth />;
  }

  // Wait until the authenticated user's dashboard data is loaded.
  if (isDashboardLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <div className="min-h-screen w-full px-5 sm:px-6 lg:px-8 2xl:px-10 py-7 md:px-8 md:py-10">
        <header className="mb-10 flex flex-col justify-between gap-6 rounded-2xl border border-indigo-900/20 bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-900 px-6 py-6 text-white shadow-lg shadow-indigo-950/10 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-2xl font-bold text-white shadow-inner">
              B
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                BizTrack
              </h1>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-indigo-200">
                Business Finance Management
              </p>

              {profile?.full_name && (
                <p className="mt-2 text-sm font-medium text-white">
                  Welcome {profile.full_name}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {selectedBusiness !== "All Businesses" && (
              <button
                type="button"
                onClick={() => setSelectedBusiness("All Businesses")}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                ← All Businesses
              </button>
            )}

            {businesses.length > 0 && (
              <button
                type="button"
                onClick={() => setIsTransactionModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-950 shadow-md transition hover:bg-indigo-50 active:scale-[0.98] cursor-pointer"
              >
                <span className="text-lg leading-none">+</span>
                Add Transaction
              </button>
            )}

            <ProfileDropdown
              profile={profile}
              email={session.user.email}
              onSignOut={handleSignOut}
            />
          </div>
        </header>

        <main>
          <section className="mb-9 md:mb-11">
            <h2 className="text-[22px] font-bold tracking-tight text-gray-800">
              {selectedBusiness === "All Businesses"
                ? "Monthly Overview"
                : `Monthly ${
                    businesses.find(
                      (business) => business.id === selectedBusiness,
                    )?.name ?? "Business"
                  } Overview`}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Your business performance at a glance.
            </p>

            <div className="mt-5 mb-6 w-full">
              <MonthSelector
                selectedMonth={selectedMonth}
                onPreviousMonth={handlePreviousMonth}
                onNextMonth={handleNextMonth}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <SummaryCard
                title="Monthly Income"
                amount={monthlyIncome}
                type="income"
              />

              <SummaryCard
                title="Monthly Expenses"
                amount={monthlyExpenses}
                type="expense"
              />

              <SummaryCard
                title="Net Profit / Loss"
                amount={monthlyProfit}
                type="profit"
                showComparison={selectedBusiness !== "All Businesses"}
                profitChangePercentage={profitChangePercentage}
                isProfitUnchanged={isProfitUnchanged}
                isProfitImproved={isProfitImproved}
              />
            </div>

            <div className="mt-6">
              <IncomeExpenseChart data={chartData} />
            </div>
          </section>

          <section className="mb-9 md:mb-11">
            <div className="mb-6">
              <h2 className="text-[22px] font-bold tracking-tight text-gray-800">
                Your Businesses
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Select a business to view its finances.
              </p>
            </div>

            {businesses.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {businesses.map((business) => (
                  <BusinessCard
                    key={business.id}
                    name={business.name}
                    description={business.description ?? ""}
                    onClick={() => setSelectedBusiness(business.id)}
                    onEdit={() => {
                      setEditingBusiness(business);
                      setIsBusinessModalOpen(true);
                    }}
                    onDelete={() => {
                      setBusinessToDelete(business);
                    }}
                    isSelected={selectedBusiness === business.id}
                  />
                ))}

                <AddBusinessCard onClick={() => setIsBusinessModalOpen(true)} />
              </div>
            ) : (
              <EmptyBusinessState
                onAddBusiness={() => setIsBusinessModalOpen(true)}
              />
            )}
          </section>

          <section className="mb-9 md:mb-11">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-[22px] font-bold tracking-tight text-gray-800">
                Recent Transactions
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    exportTransactionsToCsv(
                      sortedTransactions,
                      businesses,
                      selectedMonth,
                    )
                  }
                  disabled={sortedTransactions.length === 0}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#263B70] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D2E59] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                  Export CSV
                </button>

                <TransactionSortMenu
                  selectedSort={selectedSort}
                  onSortChange={setSelectedSort}
                />
              </div>
            </div>

            <p className="mb-6 mt-2 text-sm leading-relaxed text-slate-500">
              Your latest business transactions.
            </p>

            <TransactionFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onClear={handleClearFilters}
            />

            <TransactionList
              transactions={sortedTransactions}
              businesses={businesses}
              onDelete={handleDeleteTransaction}
              onEdit={handleEditTransaction}
            />
          </section>
        </main>

        <AddBusinessModal
          key={editingBusiness?.id ?? "new-business"}
          isOpen={isBusinessModalOpen}
          onClose={() => {
            setIsBusinessModalOpen(false);
            setEditingBusiness(null);
          }}
          onSave={handleSaveBusiness}
          editingBusiness={editingBusiness}
        />

        <DeleteBusinessModal
          isOpen={businessToDelete !== null}
          businessName={businessToDelete?.name ?? ""}
          onClose={() => setBusinessToDelete(null)}
          onConfirm={handleDeleteBusiness}
          isDeleting={isDeletingBusiness}
        />

        <AddTransactionModal
          key={editingTransaction?.id ?? "new-transaction"}
          isOpen={isTransactionModalOpen}
          onClose={() => {
            setIsTransactionModalOpen(false);
            setEditingTransaction(null);
          }}
          onSave={handleSaveTransaction}
          businesses={businesses}
          editingTransaction={editingTransaction}
        />
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={handleCloseToast}
        />
      )}
    </>
  );
}

export default App;
