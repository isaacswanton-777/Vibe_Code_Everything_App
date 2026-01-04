
import React, { useState } from 'react';
import { Mail, Activity, DollarSign, Home, ChevronRight, ArrowLeft, CheckCircle2, Circle, Shield, AlertCircle, Sparkles, Check } from 'lucide-react';

const App = () => {
    const [currentView, setCurrentView] = useState('home');
    const [insuranceStep, setInsuranceStep] = useState('notification'); // notification, review, suggestions, comparison, confirm

    // Mock data
    const data = {
        email: {
            unread: 12,
            priority: 3,
            recent: [
                { from: 'Sarah Chen', subject: 'Q1 Strategy Review', time: '2h ago', priority: true },
                { from: 'Marcus Rivera', subject: 'Client feedback on proposal', time: '4h ago', priority: true },
                { from: 'Emma Wilson', subject: 'Team sync notes', time: '5h ago', priority: false },
                { from: 'LinkedIn', subject: 'Your weekly network update', time: '1d ago', priority: false },
                { from: 'Alex Thompson', subject: 'Budget approval needed', time: '1d ago', priority: true },
            ]
        },
        health: {
            steps: 8234,
            stepsGoal: 10000,
            sleep: 7.2,
            sleepGoal: 8,
            water: 6,
            waterGoal: 8,
            activities: [
                { type: 'Morning walk', duration: '32 min', time: 'Today 7:15 AM' },
                { type: 'Yoga', duration: '20 min', time: 'Today 6:30 AM' },
                { type: 'Evening run', duration: '45 min', time: 'Yesterday 6:00 PM' }
            ]
        },
        finance: {
            balance: 12847,
            monthlySpend: 3421,
            monthlyBudget: 4500,
            recent: [
                { name: 'Grocery Store', amount: -127.43, date: 'Today', category: 'Food' },
                { name: 'Salary Deposit', amount: 4500.00, date: 'Dec 27', category: 'Income' },
                { name: 'Electric Bill', amount: -89.32, date: 'Dec 26', category: 'Utilities' },
                { name: 'Coffee Shop', amount: -6.50, date: 'Dec 26', category: 'Food' },
                { name: 'Gas Station', amount: -52.00, date: 'Dec 25', category: 'Transport' }
            ]
        },
        home: {
            tasks: [
                { task: 'Fix kitchen faucet', priority: true, done: false },
                { task: 'Schedule HVAC maintenance', priority: true, done: false },
                { task: 'Order groceries', priority: false, done: false },
                { task: 'Water plants', priority: false, done: true },
                { task: 'Take out recycling', priority: false, done: true }
            ],
            upcoming: [
                { event: 'Plumber visit', date: 'Dec 30, 2PM' },
                { event: 'HOA meeting', date: 'Jan 5, 7PM' }
            ],
            profile: {
                address: '742 Evergreen Terrace',
                propertyType: 'Single Family Home',
                yearBuilt: 1998,
                squareFeet: 2400,
                bedrooms: 4,
                bathrooms: 2.5,
                garage: true,
                alarmSystem: true,
                roofAge: 8,
                heatingType: 'Gas Furnace',
                estimatedValue: 485000
            }
        },
        insurance: {
            currentProvider: 'SafeHome Insurance',
            currentPremium: 1842,
            expiryDate: 'Jan 15, 2026',
            coverage: 485000,
            deductible: 2500,
            detectedItem: {
                name: 'Leica Q3 Camera',
                value: 6295,
                purchaseDate: 'Nov 2024',
                confidence: 'high'
            },
            quotes: [
                { provider: 'SafeHome Insurance', premium: 1923, coverage: 485000, deductible: 2500, rating: 4.2, recommended: false },
                { provider: 'Guardian Home', premium: 1678, coverage: 485000, deductible: 2500, rating: 4.6, recommended: true },
                { provider: 'Fortress Insurance', premium: 1745, coverage: 485000, deductible: 2500, rating: 4.5, recommended: true },
                { provider: 'Premier Protect', premium: 2104, coverage: 485000, deductible: 2500, rating: 4.1, recommended: false },
                { provider: 'HomeShield Plus', premium: 1889, coverage: 485000, deductible: 2500, rating: 4.3, recommended: false }
            ]
        }
    };

    const HomeView = () => (
        <div className="space-y-3" >
            {/* Email Card */}
            < div
                onClick={() => setCurrentView('email')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 active:bg-zinc-800 transition-colors cursor-pointer"
            >
                <div className="flex items-center justify-between mb-2" >
                    <div className="flex items-center gap-2" >
                        <Mail className="w-5 h-5 text-zinc-400" />
                        <span className="text-zinc-300 font-medium" > Email </span>
                    </div>
                    < ChevronRight className="w-4 h-4 text-zinc-600" />
                </div>
                < div className="flex items-baseline gap-3" >
                    <span className="text-2xl font-light text-white" > {data.email.unread} </span>
                    < span className="text-sm text-zinc-500" > unread </span>
                    < span className="text-sm text-red-400 ml-auto" > {data.email.priority} priority </span>
                </div>
            </div>

            {/* Health Card */}
            <div
                onClick={() => setCurrentView('health')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 active:bg-zinc-800 transition-colors cursor-pointer"
            >
                <div className="flex items-center justify-between mb-2" >
                    <div className="flex items-center gap-2" >
                        <Activity className="w-5 h-5 text-zinc-400" />
                        <span className="text-zinc-300 font-medium" > Health </span>
                    </div>
                    < ChevronRight className="w-4 h-4 text-zinc-600" />
                </div>
                < div className="grid grid-cols-3 gap-3 text-center" >
                    <div>
                        <div className="text-xl font-light text-white" > {data.health.steps.toLocaleString()} </div>
                        < div className="text-xs text-zinc-500" > steps </div>
                    </div>
                    < div >
                        <div className="text-xl font-light text-white" > {data.health.sleep}h </div>
                        < div className="text-xs text-zinc-500" > sleep </div>
                    </div>
                    < div >
                        <div className="text-xl font-light text-white" > {data.health.water} / {data.health.waterGoal} </div>
                        < div className="text-xs text-zinc-500" > water </div>
                    </div>
                </div>
            </div>

            {/* Finance Card */}
            <div
                onClick={() => setCurrentView('finance')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 active:bg-zinc-800 transition-colors cursor-pointer"
            >
                <div className="flex items-center justify-between mb-2" >
                    <div className="flex items-center gap-2" >
                        <DollarSign className="w-5 h-5 text-zinc-400" />
                        <span className="text-zinc-300 font-medium" > Finance </span>
                    </div>
                    < ChevronRight className="w-4 h-4 text-zinc-600" />
                </div>
                < div className="flex items-baseline gap-3 mb-2" >
                    <span className="text-2xl font-light text-white" > ${data.finance.balance.toLocaleString()} </span>
                    < span className="text-sm text-zinc-500" > balance </span>
                </div>
                < div className="flex items-center gap-2 text-sm" >
                    <span className="text-zinc-400" > ${data.finance.monthlySpend.toLocaleString()} / ${data.finance.monthlyBudget.toLocaleString()}</span >
                    <span className="text-xs text-zinc-600" > this month </span>
                </div>
            </div>

            {/* Home Card */}
            <div
                onClick={() => setCurrentView('homeDetail')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 active:bg-zinc-800 transition-colors cursor-pointer"
            >
                <div className="flex items-center justify-between mb-2" >
                    <div className="flex items-center gap-2" >
                        <Home className="w-5 h-5 text-zinc-400" />
                        <span className="text-zinc-300 font-medium" > Home </span>
                    </div>
                    < ChevronRight className="w-4 h-4 text-zinc-600" />
                </div>
                < div className="flex items-baseline gap-3" >
                    <span className="text-2xl font-light text-white" > {data.home.tasks.filter(t => !t.done).length} </span>
                    < span className="text-sm text-zinc-500" > tasks </span>
                    < span className="text-sm text-amber-400 ml-auto" > {data.home.tasks.filter(t => t.priority && !t.done).length} urgent </span>
                </div>
            </div>
        </div>
    );

    const EmailView = () => (
        <div className="space-y-3" >
            <div className="flex items-center justify-between mb-4" >
                <div className="text-xs text-zinc-500" > {data.email.unread} unread • {data.email.priority} priority </div>
            </div>
            {
                data.email.recent.map((email, i) => (
                    <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4" >
                        <div className="flex items-start justify-between mb-1" >
                            <span className="text-white font-medium text-sm" > {email.from} </span>
                            < span className="text-xs text-zinc-500" > {email.time} </span>
                        </div>
                        < div className="text-sm text-zinc-400" > {email.subject} </div>
                        {
                            email.priority && (
                                <div className="mt-2 inline-block px-2 py-0.5 bg-red-950 border border-red-900 rounded text-xs text-red-400">
                                    Priority
                                </div>
                            )
                        }
                    </div>
                ))}
        </div>
    );

    const HealthView = () => (
        <div className="space-y-4" >
            <div className="space-y-3" >
                <div>
                    <div className="flex justify-between mb-1.5" >
                        <span className="text-sm text-zinc-400" > Steps </span>
                        < span className="text-sm text-white" > {data.health.steps.toLocaleString()} / {data.health.stepsGoal.toLocaleString()} </span>
                    </div>
                    < div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden" >
                        <div
                            className="h-full bg-white rounded-full"
                            style={{ width: `${(data.health.steps / data.health.stepsGoal) * 100}%` }}
                        />
                    </div>
                </div>

                < div >
                    <div className="flex justify-between mb-1.5" >
                        <span className="text-sm text-zinc-400" > Sleep </span>
                        < span className="text-sm text-white" > {data.health.sleep}h / {data.health.sleepGoal}h </span>
                    </div>
                    < div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden" >
                        <div
                            className="h-full bg-white rounded-full"
                            style={{ width: `${(data.health.sleep / data.health.sleepGoal) * 100}%` }}
                        />
                    </div>
                </div>

                < div >
                    <div className="flex justify-between mb-1.5" >
                        <span className="text-sm text-zinc-400" > Water </span>
                        < span className="text-sm text-white" > {data.health.water} / {data.health.waterGoal} glasses </span>
                    </div>
                    < div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden" >
                        <div
                            className="h-full bg-white rounded-full"
                            style={{ width: `${(data.health.water / data.health.waterGoal) * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            < div className="pt-2" >
                <div className="text-xs text-zinc-500 mb-3" > RECENT ACTIVITIES </div>
                < div className="space-y-2" >
                    {
                        data.health.activities.map((activity, i) => (
                            <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3" >
                                <div className="flex justify-between items-start" >
                                    <div>
                                        <div className="text-sm text-white font-medium" > {activity.type} </div>
                                        < div className="text-xs text-zinc-500 mt-0.5" > {activity.time} </div>
                                    </div>
                                    < div className="text-sm text-zinc-400" > {activity.duration} </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );

    const FinanceView = () => {
        const spendPercent = (data.finance.monthlySpend / data.finance.monthlyBudget) * 100;

        return (
            <div className="space-y-4" >
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4" >
                    <div className="text-xs text-zinc-500 mb-1" > CURRENT BALANCE </div>
                    < div className="text-3xl font-light text-white" > ${data.finance.balance.toLocaleString()} </div>
                </div>

                < div >
                    <div className="flex justify-between mb-2" >
                        <span className="text-xs text-zinc-500" > MONTHLY BUDGET </span>
                        < span className="text-sm text-white" > ${data.finance.monthlySpend.toLocaleString()} / ${data.finance.monthlyBudget.toLocaleString()}</span >
                    </div>
                    < div className="h-2 bg-zinc-900 rounded-full overflow-hidden" >
                        <div
                            className={`h-full rounded-full ${spendPercent > 90 ? 'bg-red-500' : spendPercent > 75 ? 'bg-amber-500' : 'bg-white'}`}
                            style={{ width: `${Math.min(spendPercent, 100)}%` }
                            }
                        />
                    </div>
                </div>

                < div className="pt-2" >
                    <div className="text-xs text-zinc-500 mb-3" > RECENT TRANSACTIONS </div>
                    < div className="space-y-2" >
                        {
                            data.finance.recent.map((transaction, i) => (
                                <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3" >
                                    <div className="flex justify-between items-start mb-1" >
                                        <div className="text-sm text-white font-medium" > {transaction.name} </div>
                                        < div className={`text-sm font-medium ${transaction.amount > 0 ? 'text-green-400' : 'text-white'}`} >
                                            {transaction.amount > 0 ? '+' : ''}{transaction.amount < 0 ? '-' : ''}${Math.abs(transaction.amount).toFixed(2)}
                                        </div>
                                    </div>
                                    < div className="flex justify-between items-center" >
                                        <div className="text-xs text-zinc-500" > {transaction.category} </div>
                                        < div className="text-xs text-zinc-600" > {transaction.date} </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        );
    };

    const InsuranceNotification = () => (
        <div className="space-y-4" >
            <div className="bg-amber-950 border border-amber-900 rounded-lg p-4" >
                <div className="flex items-start gap-3" >
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1" >
                        <div className="text-white font-medium mb-1" > Insurance Renewal Due </div>
                        < div className="text-sm text-amber-200 mb-3" > Your home insurance expires on {data.insurance.expiryDate} </div>
                        < button
                            onClick={() => setInsuranceStep('review')}
                            className="w-full bg-white text-black py-2 rounded-lg font-medium text-sm active:bg-zinc-200 transition-colors"
                        >
                            Start Renewal Process
                        </button>
                    </div>
                </div>
            </div>

            < div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4" >
                <div className="text-xs text-zinc-500 mb-2" > CURRENT POLICY </div>
                < div className="text-white font-medium mb-1" > {data.insurance.currentProvider} </div>
                < div className="text-sm text-zinc-400" > ${data.insurance.currentPremium} /year</div >
            </div>
        </div>
    );

    const InsuranceReview = () => (
        <div className="space-y-4" >
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4" >
                <div className="flex items-center gap-2 mb-3" >
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-zinc-400" > Information auto - populated from your home profile </span>
                </div>

                < div className="space-y-3 text-sm" >
                    <div className="flex justify-between" >
                        <span className="text-zinc-400" > Property Address </span>
                        < span className="text-white" > {data.home.profile.address} </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Property Type </span>
                        < span className="text-white" > {data.home.profile.propertyType} </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Year Built </span>
                        < span className="text-white" > {data.home.profile.yearBuilt} </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Square Footage </span>
                        < span className="text-white" > {data.home.profile.squareFeet.toLocaleString()} sq ft </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Bedrooms / Bathrooms </span>
                        < span className="text-white" > {data.home.profile.bedrooms} / {data.home.profile.bathrooms} </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Alarm System </span>
                        < span className="text-white" > Yes </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Roof Age </span>
                        < span className="text-white" > {data.home.profile.roofAge} years </span>
                    </div>
                    < div className="flex justify-between" >
                        <span className="text-zinc-400" > Estimated Value </span>
                        < span className="text-white" > ${data.home.profile.estimatedValue.toLocaleString()} </span>
                    </div>
                </div>
            </div>

            < button
                onClick={() => setInsuranceStep('suggestions')}
                className="w-full bg-white text-black py-3 rounded-lg font-medium active:bg-zinc-200 transition-colors"
            >
                Continue
            </button>
        </div>
    );

    const InsuranceSuggestions = () => (
        <div className="space-y-4" >
            <div className="bg-blue-950 border border-blue-900 rounded-lg p-4" >
                <div className="flex items-start gap-3" >
                    <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1" >
                        <div className="text-white font-medium mb-1" > New High - Value Item Detected </div>
                        < div className="text-sm text-blue-200 mb-3" > Based on your recent banking activity, we noticed a high - value purchase that should be added to your policy.</div>

                        < div className="bg-black/30 rounded-lg p-3 mb-3" >
                            <div className="text-white font-medium" > {data.insurance.detectedItem.name} </div>
                            < div className="text-sm text-zinc-400 mt-1" > Purchased: {data.insurance.detectedItem.purchaseDate} </div>
                            < div className="text-sm text-white mt-1" > Value: ${data.insurance.detectedItem.value.toLocaleString()} </div>
                        </div>

                        < div className="flex gap-2" >
                            <button
                                onClick={() => setInsuranceStep('comparison')}
                                className="flex-1 bg-white text-black py-2 rounded-lg font-medium text-sm active:bg-zinc-200 transition-colors"
                            >
                                Add to Policy
                            </button>
                            < button
                                onClick={() => setInsuranceStep('comparison')}
                                className="px-4 bg-transparent border border-zinc-700 text-white py-2 rounded-lg font-medium text-sm active:bg-zinc-800 transition-colors"
                            >
                                Skip
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const InsuranceComparison = () => (
        <div className="space-y-4" >
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4" >
                <div className="text-xs text-zinc-500 mb-2" > GATHERING QUOTES </div>
                < div className="text-sm text-zinc-400" > Comparing rates from 5 providers based on your profile and preferences...</div>
            </div>

            < div className="text-xs text-zinc-500 mb-2" > RECOMMENDED FOR YOU </div>

            {
                data.insurance.quotes.filter(q => q.recommended).map((quote, i) => (
                    <div key={i} className="bg-zinc-900 border-2 border-white rounded-lg p-4" >
                        <div className="flex items-start justify-between mb-3" >
                            <div>
                                <div className="text-white font-medium mb-1" > {quote.provider} </div>
                                < div className="flex items-center gap-2" >
                                    <span className="text-xs text-zinc-400" > Rating {quote.rating} </span>
                                    < span className="text-xs text-zinc-600" >•</span>
                                    < span className="text-xs text-zinc-400" > ${quote.deductible.toLocaleString()} deductible </span>
                                </div>
                            </div>
                            < div className="text-right" >
                                <div className="text-2xl font-light text-white" > ${quote.premium} </div>
                                < div className="text-xs text-zinc-500" > /year</div >
                            </div>
                        </div>
                        < div className="text-xs text-green-400 mb-3" >
                            Save ${data.insurance.currentPremium - quote.premium} / year vs current policy
                        </div>
                        < button className="w-full bg-white text-black py-2 rounded-lg font-medium text-sm active:bg-zinc-200 transition-colors" >
                            Select This Policy
                        </button>
                    </div>
                ))
            }

            <div className="text-xs text-zinc-500 mb-2 pt-2" > OTHER OPTIONS </div>

            {
                data.insurance.quotes.filter(q => !q.recommended).map((quote, i) => (
                    <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3" >
                        <div className="flex items-center justify-between" >
                            <div>
                                <div className="text-white text-sm font-medium" > {quote.provider} </div>
                                < div className="text-xs text-zinc-500 mt-0.5" > Rating {quote.rating} </div>
                            </div>
                            < div className="text-right" >
                                <div className="text-lg font-light text-white" > ${quote.premium} </div>
                                < div className="text-xs text-zinc-500" > /year</div >
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    );

    const HomeView2 = () => {
        if (insuranceStep === 'notification') {
            return <InsuranceNotification />;
        } else if (insuranceStep === 'review') {
            return <InsuranceReview />;
        } else if (insuranceStep === 'suggestions') {
            return <InsuranceSuggestions />;
        } else if (insuranceStep === 'comparison') {
            return <InsuranceComparison />;
        }

        return (
            <div className="space-y-4" >
                <div>
                    <div className="text-xs text-zinc-500 mb-3" > TASKS </div>
                    < div className="space-y-2" >
                        {
                            data.home.tasks.map((task, i) => (
                                <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 flex items-center gap-3" >
                                    {
                                        task.done ? (
                                            <CheckCircle2 className="w-5 h-5 text-zinc-600 flex-shrink-0" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                                        )
                                    }
                                    <div className="flex-1" >
                                        <div className={`text-sm ${task.done ? 'text-zinc-600 line-through' : 'text-white'}`}>
                                            {task.task}
                                        </div>
                                    </div>
                                    {
                                        task.priority && !task.done && (
                                            <div className="px-2 py-0.5 bg-amber-950 border border-amber-900 rounded text-xs text-amber-400" >
                                                Urgent
                                            </div>
                                        )
                                    }
                                </div>
                            ))}
                    </div>
                </div>

                < div className="pt-2" >
                    <div className="text-xs text-zinc-500 mb-3" > UPCOMING </div>
                    < div className="space-y-2" >
                        {
                            data.home.upcoming.map((item, i) => (
                                <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3" >
                                    <div className="text-sm text-white font-medium" > {item.event} </div>
                                    < div className="text-xs text-zinc-500 mt-1" > {item.date} </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-black text-white p-4 pb-8 max-w-md mx-auto" >
            <div className="mb-6 pt-2" >
                {currentView === 'home' ? (
                    <div>
                        <h1 className="text-2xl font-light text-white mb-1" > Everything </h1>
                        < div className="text-sm text-zinc-500" > Monday, December 29 </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-3" >
                        <button
                            onClick={
                                () => {
                                    setCurrentView('home');
                                    setInsuranceStep('notification');
                                }
                            }
                            className="p-2 -ml-2 active:bg-zinc-900 rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-zinc-400" />
                        </button>
                        < h1 className="text-xl font-light text-white capitalize" >
                            {currentView === 'homeDetail' ? 'Home Insurance Renewal' : currentView}
                        </h1>
                    </div>
                )}
            </div>

            {currentView === 'home' && <HomeView />}
            {currentView === 'email' && <EmailView />}
            {currentView === 'health' && <HealthView />}
            {currentView === 'finance' && <FinanceView />}
            {currentView === 'homeDetail' && <HomeView2 />}
        </div>
    );
};

export default App;