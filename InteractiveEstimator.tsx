import React, { useState, useEffect } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, Info, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface InteractiveEstimatorProps {
  onEstimateSaved: (estimateDetails: string) => void;
}

export default function InteractiveEstimator({ onEstimateSaved }: InteractiveEstimatorProps) {
  const [category, setCategory] = useState<'flooring' | 'tile' | 'remodel'>('tile');
  const [materialGrade, setMaterialGrade] = useState<'select' | 'custom' | 'heirloom'>('custom');
  
  // Flooring & Tile slide scale (Square footage)
  const [sqft, setSqft] = useState<number>(350);

  // Remodel space type selection
  const [remodelType, setRemodelType] = useState<'bathroom' | 'kitchen' | 'main-floor' | 'whole-house'>('kitchen');

  // Interactive Premium checklist boolean triggers
  const [addIns, setAddIns] = useState({
    subfloorLeveling: true,
    waterproofingWarranty: true,
    premiumEpoxyFinish: false,
    structuralReinforce: false,
  });

  const [estimate, setEstimate] = useState<{ min: number; max: number; breakdown: string[] }>({ min: 0, max: 0, breakdown: [] });
  const [hasSaved, setHasSaved] = useState(false);

  // Recalculate cost dynamically based on variables
  useEffect(() => {
    let basePrice = 0;
    let ratePerSqft = 0;
    const includedPhases: string[] = [];

    // 1. Calculate base or rate depending on category
    if (category === 'flooring') {
      basePrice = 1200; // prep flat fee
      ratePerSqft = materialGrade === 'select' ? 14 : materialGrade === 'custom' ? 22 : 36;
      includedPhases.push('Moisture barrier & subfloor verification', 'Acoustic soundproof dampening layers', 'Precision board inlay & expansion joints');
    } else if (category === 'tile') {
      basePrice = 1800; // wetbed wetroom flat setting fee
      ratePerSqft = materialGrade === 'select' ? 24 : materialGrade === 'custom' ? 38 : 58;
      includedPhases.push('Laser alignment & mosaic layout mapping', 'Schluter-KERDI waterproofing barrier', 'Precision mitred border cuts & metal trim fittings');
    } else {
      // Remodel flat base settings
      const remodelBases = {
        bathroom: 18000,
        kitchen: 35000,
        'main-floor': 68000,
        'whole-house': 135000
      };
      basePrice = remodelBases[remodelType];
      
      const gradeMultiplier = materialGrade === 'select' ? 1.0 : materialGrade === 'custom' ? 1.25 : 1.6;
      basePrice = basePrice * gradeMultiplier;
      includedPhases.push('Mechanical, plumbing & structural configurations', 'Custom cabinet building & quartzite paneling', 'Smart home spatial insulation & ambient dimmers');
    }

    // Calculate subtotal from size
    let subtotal = basePrice;
    if (category !== 'remodel') {
      subtotal += ratePerSqft * sqft;
    }

    // 2. Add-in flat rates
    if (addIns.subfloorLeveling) {
      subtotal += category === 'remodel' ? 2500 : 4 * sqft;
      includedPhases.push('Self-leveling wear layer substrate installation');
    }
    if (addIns.waterproofingWarranty) {
      subtotal += category === 'remodel' ? 3500 : 1500;
      includedPhases.push('LIFETIME Schluter-KERDI waterproofing certification');
    }
    if (addIns.premiumEpoxyFinish) {
      subtotal += category === 'remodel' ? 1200 : 700;
      includedPhases.push('Laticrete custom stain-proof epoxy grouting');
    }
    if (addIns.structuralReinforce) {
      subtotal += category === 'remodel' ? 6000 : 1800;
      includedPhases.push('Subfloor structural beef-up & load deflection calculations');
    }

    // Create a luxury variance range
    const min = Math.round(subtotal * 0.95);
    const max = Math.round(subtotal * 1.05);

    setEstimate({
      min,
      max,
      breakdown: Array.from(new Set(includedPhases))
    });
  }, [category, materialGrade, sqft, remodelType, addIns]);

  const handleApplyEstimate = () => {
    const configText = `Andr's Quote Estimate: Category: ${category.toUpperCase()} | Material Grade: ${materialGrade.toUpperCase()} | Scale: ${
      category === 'remodel' ? remodelType.toUpperCase() : sqft + ' SQFT'
    } | Estimate Value Range: $${estimate.min.toLocaleString()} - $${estimate.max.toLocaleString()} | Options Included: ${Object.keys(addIns)
      .filter((k) => addIns[k as keyof typeof addIns])
      .map((k) => k.replace(/([A-Z])/g, ' $1'))
      .join(', ')}`;
    
    onEstimateSaved(configText);
    setHasSaved(true);
    
    // Smoothly scroll down to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      setTimeout(() => {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setHasSaved(false);
      }, 900);
    }
  };

  return (
    <section id="estimator" className="relative py-24 md:py-32 bg-[#0F0F0F] border-t border-b border-white/10 overflow-hidden">
      
      {/* Decorative linear background element */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-7xl h-full border-x border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
            Bespoke Pricing Transparency
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal">
            Precision Project Cost Estimator
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-400 mx-auto mt-4" />
          <p className="text-stone-400 text-xs md:text-sm tracking-wide mt-4 font-light leading-relaxed max-w-2xl mx-auto">
            Configure your custom flooring, custom stone tile layouts, or high-end kitchen and structural remodeling parameters below. Lock in your live estimate range to transfer into a dedicated consultation form.
          </p>
        </div>

        {/* Dynamic Builder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: Parameters Form Controller (7 cols) */}
          <div className="lg:col-span-7 glass border border-white/10 p-6 md:p-10 rounded-sm flex flex-col justify-between shadow-2xl relative">
            
            {/* Background design accents */}
            <div className="absolute top-4 right-4 text-white/5 select-none">
              <Calculator className="w-24 h-24" />
            </div>

            <div className="space-y-8 relative z-10">
              
              {/* Variable 1: Project Specialty Select */}
              <div>
                <label className="block font-serif text-xs tracking-widest text-gold-400 uppercase mb-4">
                  Step 1: Choose Construction Category
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['flooring', 'tile', 'remodel'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-3.5 px-3 rounded-sm text-[10px] md:text-xs font-semibold tracking-widest uppercase border text-center transition-all duration-300 ${
                        category === cat
                          ? 'border-gold-400 bg-gold-500/10 text-gold-200'
                          : 'border-white/5 bg-white/3 text-stone-400 hover:text-stone-200 hover:border-white/20'
                      }`}
                    >
                      {cat === 'flooring' ? 'Flooring' : cat === 'tile' ? 'Tile Work' : 'Master Remodel'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Variable 2: Size & Scale Details */}
              <div>
                {category !== 'remodel' ? (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <label className="block font-serif text-xs tracking-widest text-gold-400 uppercase">
                        Step 2: Approximate Service Area Size (SQFT)
                      </label>
                      <span className="font-mono text-gold-200 text-sm font-semibold bg-white/5 px-3 py-1 rounded-sm border border-white/10">
                        {sqft} SQ FT
                      </span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={1800}
                      step={25}
                      value={sqft}
                      onChange={(e) => setSqft(parseInt(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold-500 outline-none"
                    />
                    <div className="flex justify-between text-[10px] text-stone-550 font-mono mt-2 uppercase tracking-widest">
                      <span>Min 100 sqft (Kitchen Backsplash/Entry)</span>
                      <span>Max 1,800 sqft (Full Main Floor Plan)</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block font-serif text-xs tracking-widest text-gold-400 uppercase mb-4">
                      Step 2: Area Target & Remodel Boundary
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'bathroom', label: 'Walk-In Spa Bathroom' },
                        { id: 'kitchen', label: 'Gourmet Luxury Kitchen' },
                        { id: 'main-floor', label: 'Full Main Floor Layout' },
                        { id: 'whole-house', label: 'Whole House Deep Remodel' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setRemodelType(t.id as any)}
                          className={`py-3 px-3 rounded-sm text-[10px] md:text-xs font-medium border text-left flex items-center justify-between transition-all duration-300 ${
                            remodelType === t.id
                              ? 'border-gold-400 bg-gold-500/5 text-gold-300'
                              : 'border-white/5 bg-white/3 text-stone-400 hover:text-stone-300 hover:border-white/20'
                          }`}
                        >
                          <span>{t.label}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 opacity-60" style={{ display: remodelType === t.id ? 'block' : 'none' }} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Variable 3: Sourced Material Grade Selection */}
              <div>
                <label className="block font-serif text-xs tracking-widest text-gold-400 uppercase mb-4">
                  Step 3: Sourced Material Grade Quality
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'select',
                      title: 'Artisan Select',
                      desc: 'Premium builder-grade. Standard custom oak planks or tiles with solid lifetime durability finishes.'
                    },
                    {
                      id: 'custom',
                      title: 'Exclusive Custom',
                      desc: 'Bespoke European wide-planks, French herringbone cuts, or high-end large scale porcelain/slabs.'
                    },
                    {
                      id: 'heirloom',
                      title: 'Heirloom Estate',
                      desc: 'Extremely rare imported bookmatched Carrara, exotic hardwood, state-of-the-art designer selections.'
                    }
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setMaterialGrade(g.id as any)}
                      className={`p-4 rounded-sm border text-left flex flex-col justify-between transition-all duration-300 h-full ${
                        materialGrade === g.id
                          ? 'border-gold-400 bg-gold-500/10 text-gold-300'
                          : 'border-white/5 bg-white/3 text-stone-400 hover:text-stone-300'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold tracking-wider uppercase mb-1.5">
                          {g.title}
                        </span>
                        <span className="block text-[10px] leading-relaxed text-stone-400 font-light font-sans">
                          {g.desc}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Variable 4: Structural Custom add-on capabilities */}
              <div>
                <label className="block font-serif text-xs tracking-widest text-gold-400 uppercase mb-4">
                  Step 4: Custom Technical Options
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    {
                      key: 'subfloorLeveling',
                      label: category === 'remodel' ? 'Complete Custom Subfloor Leveling' : 'Precision Subfloor Self-Leveling Map',
                      desc: 'Ensures absolute subfloor flat-surface alignment, eliminating squeaks and structural joint stresses.'
                    },
                    {
                      key: 'waterproofingWarranty',
                      label: 'High-Integrity Wet Seal Schluter Membrane',
                      desc: 'Commercial-grade, 100% mold-proof, lifetime waterproofing shield system across wet boundaries.'
                    },
                    {
                      key: 'premiumEpoxyFinish',
                      label: 'Advanced Grouting Epoxy Sealants',
                      desc: 'Provides zero-color staining, extreme crack prevention, and pristine low-effort clean thresholds.'
                    },
                    {
                      key: 'structuralReinforce',
                      label: 'Extra Structural Framing Deflection Buffers',
                      desc: 'Joist beef-up calculations engineered for giant tile weights or heavy master furniture suites.'
                    }
                  ].map((option) => (
                    <div
                      key={option.key}
                      onClick={() =>
                        setAddIns((prev) => ({
                          ...prev,
                          [option.key]: !prev[option.key as keyof typeof addIns]
                        }))
                      }
                      className={`p-3.5 rounded-sm border cursor-pointer select-none transition-all duration-300 flex items-start space-x-3 ${
                        addIns[option.key as keyof typeof addIns]
                          ? 'border-gold-400/50 bg-white/5 text-stone-200'
                          : 'border-white/5 bg-white/3 text-stone-500 hover:border-white/10'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          addIns[option.key as keyof typeof addIns]
                            ? 'bg-gold-500 border-gold-500 text-stone-950'
                            : 'border-white/10 bg-white/5'
                        }`}
                      >
                        {addIns[option.key as keyof typeof addIns] && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <span className="block text-xs font-semibold tracking-wide text-stone-200">
                          {option.label}
                        </span>
                        <span className="block text-[10px] leading-relaxed text-stone-400 font-light mt-0.5">
                          {option.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: Price Ledger Receipt Card (5 cols) */}
          <div className="lg:col-span-5 lg:h-full flex flex-col">
            <div className="glass border border-white/10 p-6 md:p-8 rounded-sm shadow-2xl flex flex-col justify-between flex-grow relative">
              
              {/* Gold luxury label tag */}
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-gold-500 text-stone-950 text-[9px] tracking-[0.25em] font-extrabold px-3 py-1 uppercase rounded-sm">
                Live Configuration Ledger
              </div>

              <div>
                <div className="flex items-center space-x-3 border-b border-white/10 pb-6 mb-6">
                  <Calculator className="w-5 h-5 text-gold-400" />
                  <span className="font-serif text-lg text-white font-medium tracking-wide">
                    Estimator Proposal
                  </span>
                </div>

                {/* Estimation large number reading */}
                <div className="text-center bg-white/5 p-6 rounded-sm border border-white/10 mb-6">
                  <span className="block text-[10px] tracking-[0.3em] text-stone-400 uppercase font-semibold mb-2">
                    Approximate Local Price Range
                  </span>
                  <div className="font-serif text-3xl md:text-4.5xl text-gold-300 font-semibold tracking-tight">
                    ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                  </div>
                  <span className="block text-[10px] text-stone-500 mt-2 italic">
                    Includes highly trusted Columbus, OH labor, cleanup, & material transit
                  </span>
                </div>

                {/* Specs metadata details list */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs border-b border-white/10 pb-2.5">
                    <span className="text-stone-400 tracking-wide font-light">Custom Specialty</span>
                    <span className="text-stone-200 uppercase tracking-widest text-[11px] font-semibold">
                      {category === 'flooring' ? 'Bespoke Flooring' : category === 'tile' ? 'Artisanal Tile Work' : 'Master Remodeling'}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-white/10 pb-2.5">
                    <span className="text-stone-400 tracking-wide font-light">Volume Scale</span>
                    <span className="text-stone-200 uppercase tracking-widest text-[11px] font-semibold">
                      {category === 'remodel' ? remodelType.replace('-', ' ') : `${sqft} SQ FT`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-white/10 pb-2.5">
                    <span className="text-stone-400 tracking-wide font-light">Materials Quality Grade</span>
                    <span className="text-stone-200 uppercase tracking-widest text-[11px] font-semibold">
                      {materialGrade === 'select' ? 'Artisan Select' : materialGrade === 'custom' ? 'Exclusive Custom' : 'Heirloom Estate'}
                    </span>
                  </div>
                </div>

                {/* Included construction phases */}
                <div className="space-y-3 mb-6 bg-white/3 border border-white/5 p-4 rounded-sm">
                  <span className="block text-[10px] tracking-[0.2em] text-gold-400 uppercase font-semibold">
                    Scope of Work Phase Checklist:
                  </span>
                  <div className="flex flex-col space-y-2.5 mt-2">
                    {estimate.breakdown.map((phase) => (
                      <div key={phase} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                        <span className="text-stone-300 text-[11px] tracking-wide leading-tight font-light">{phase}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Apply cost button */}
              <div>
                <button
                  type="button"
                  onClick={handleApplyEstimate}
                  disabled={hasSaved}
                  className={`w-full py-4.5 rounded-sm text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2 shadow-lg ${
                    hasSaved
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gold-500 hover:bg-gold-600 text-stone-950 shadow-gold-500/10 hover:shadow-gold-500/25'
                  }`}
                >
                  {hasSaved ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span>Estimate Saved & Form Populated!</span>
                    </>
                  ) : (
                    <>
                      <span>Lock In & Apply Configuration</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <div className="flex items-center space-x-2 justify-center mt-3 text-[10px] text-stone-500">
                  <Info className="w-3 h-3 text-stone-500" />
                  <span>This selection will prepopulate the consultations form.</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
