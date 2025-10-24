
import React, { useState, useMemo } from 'react';
import type { AgeResult, ZodiacSign } from './types';
import { calculateAgeDetails } from './utils/ageCalculator';
import { getZodiacSign } from './utils/zodiac';
import { getFunFactForDate } from './services/geminiService';
import { DateInput } from './components/DateInput';
import { ResultCard } from './components/ResultCard';
import { ZodiacCard } from './components/ZodiacCard';
import { FunFactCard } from './components/FunFactCard';

const App: React.FC = () => {
    const [day, setDay] = useState<string>('');
    const [month, setMonth] = useState<string>('');
    const [year, setYear] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [ageResult, setAgeResult] = useState<AgeResult | null>(null);
    const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);
    const [funFact, setFunFact] = useState<string | null>(null);
    const [isLoadingFact, setIsLoadingFact] = useState<boolean>(false);
    const [showResults, setShowResults] = useState<boolean>(false);

    const isValidDate = (d: string, m: string, y: string): boolean => {
        const dayNum = parseInt(d, 10);
        const monthNum = parseInt(m, 10);
        const yearNum = parseInt(y, 10);

        if (isNaN(dayNum) || isNaN(monthNum) || isNaN(yearNum)) return false;
        if (yearNum < 1900 || yearNum > new Date().getFullYear()) return false;
        if (monthNum < 1 || monthNum > 12) return false;
        if (dayNum < 1 || dayNum > 31) return false;

        const date = new Date(yearNum, monthNum - 1, dayNum);
        return date.getFullYear() === yearNum && date.getMonth() === monthNum - 1 && date.getDate() === dayNum;
    };

    const handleCalculate = async () => {
        setError(null);
        setShowResults(false);

        if (!day || !month || !year) {
            setError('Semua kolom tanggal lahir harus diisi.');
            return;
        }

        if (!isValidDate(day, month, year)) {
            setError('Tanggal yang Anda masukkan tidak valid.');
            return;
        }

        const birthDate = new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10));
        if (birthDate > new Date()) {
            setError('Tanggal lahir tidak boleh di masa depan.');
            return;
        }
        
        const ageDetails = calculateAgeDetails(birthDate);
        setAgeResult(ageDetails);

        const zodiac = getZodiacSign(parseInt(day, 10), parseInt(month, 10));
        setZodiacSign(zodiac);
        
        setShowResults(true);

        setIsLoadingFact(true);
        setFunFact(null);
        try {
            const fact = await getFunFactForDate(parseInt(month, 10), parseInt(day, 10));
            setFunFact(fact);
        } catch (e) {
            console.error(e);
            setFunFact('Gagal memuat fakta menarik. Silakan coba lagi nanti.');
        } finally {
            setIsLoadingFact(false);
        }
    };
    
    const summaryCards = useMemo(() => {
        if (!ageResult) return [];
        return [
            { label: 'Total Bulan', value: ageResult.totalMonths.toLocaleString('id-ID') },
            { label: 'Total Minggu', value: ageResult.totalWeeks.toLocaleString('id-ID') },
            { label: 'Total Jam', value: ageResult.totalHours.toLocaleString('id-ID') },
            { label: 'Total Menit', value: ageResult.totalMinutes.toLocaleString('id-ID') },
        ];
    }, [ageResult]);

    return (
        <div className="min-h-screen bg-gray-950 text-gray-200 flex flex-col items-center p-4 sm:p-6 md:p-12">
            <div className="w-full max-w-4xl mx-auto">
                <header className="text-center mb-10">
                    <h1 className="text-5xl sm:text-6xl font-bold text-gray-100 tracking-tight">
                        Kalkulator Usia
                    </h1>
                    <p className="text-gray-400 mt-3 text-lg">
                        Masukkan tanggal lahir Anda untuk melihat analisis mendalam.
                    </p>
                </header>

                <main>
                    <div className="bg-gray-900/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-gray-800 shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                            <DateInput label="Hari" value={day} onChange={setDay} placeholder="DD" />
                            <DateInput label="Bulan" value={month} onChange={setMonth} placeholder="MM" />
                            <DateInput label="Tahun" value={year} onChange={setYear} placeholder="YYYY" />
                            <button
                                onClick={handleCalculate}
                                className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-lg transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                            >
                                Hitung Usia
                            </button>
                        </div>
                        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                    </div>

                    {showResults && ageResult && (
                         <div className="mt-12 animate-fade-in space-y-10">
                            <div className="text-center">
                                <p className="text-gray-400 text-xl">Umur Anda Saat Ini</p>
                                <div className="flex justify-center items-baseline space-x-2 sm:space-x-4 mt-2">
                                    <p className="text-6xl sm:text-8xl font-bold text-gray-50">{ageResult.years}</p><span className="text-2xl text-gray-400">Tahun</span>
                                    <p className="text-6xl sm:text-8xl font-bold text-gray-50">{ageResult.months}</p><span className="text-2xl text-gray-400">Bulan</span>
                                    <p className="text-6xl sm:text-8xl font-bold text-gray-50">{ageResult.days}</p><span className="text-2xl text-gray-400">Hari</span>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ResultCard label="Ulang Tahun Berikutnya" value={`${ageResult.nextBirthday.months} bulan ${ageResult.nextBirthday.days} hari lagi`} />
                                {zodiacSign && <ZodiacCard sign={zodiacSign} />}
                                <FunFactCard fact={funFact} isLoading={isLoadingFact} className="md:col-span-2" />
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-center text-gray-200 mb-6">Detail Usia</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {summaryCards.map(card => <ResultCard key={card.label} label={card.label} value={card.value} />)}
                                </div>
                            </div>
                         </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
