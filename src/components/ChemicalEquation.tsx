import React from 'react';
import { FormulaToken } from '../types/chemistry';

interface ChemicalEquationProps {
  tokens: FormulaToken[];
  showOxidationStates?: boolean;
}

export const ChemicalEquation: React.FC<ChemicalEquationProps> = ({
  tokens,
  showOxidationStates = true,
}) => {
  return (
    <div className="flex flex-wrap items-end gap-x-2.5 gap-y-2 font-mono-tabular text-lg font-semibold text-slate-900 sm:text-xl">
      {tokens.map((token, idx) => {
        if (token.type === 'text') {
          return (
            <span key={idx} className="pb-0.5 text-slate-500">
              {token.text}
            </span>
          );
        }

        return (
          <span key={idx} className="inline-flex items-end">
            {token.coeff && (
              <span className="mr-0.5 pb-0.5 text-blue-700 font-bold">{token.coeff}</span>
            )}
            <span className="inline-flex items-end">
              {token.parts?.map((part, pIdx) => (
                <span key={pIdx} className="inline-flex flex-col items-center leading-none">
                  {showOxidationStates && (
                    <span
                      className={`mb-1 min-h-[0.95rem] text-[11px] font-semibold tracking-tight ${
                        part.ox
                          ? part.ox.startsWith('+')
                            ? 'text-amber-700'
                            : part.ox.startsWith('-')
                              ? 'text-blue-700'
                              : 'text-slate-500'
                          : 'text-transparent select-none'
                      }`}
                    >
                      {part.ox || '0'}
                    </span>
                  )}
                  <span className="inline-flex items-baseline">
                    <span>{part.symbol}</span>
                    {part.sub && (
                      <sub className="ml-0.5 text-[0.72em] leading-none text-slate-700">
                        {part.sub}
                      </sub>
                    )}
                  </span>
                </span>
              ))}
            </span>
            {token.state && (
              <span className="ml-0.5 pb-0.5 text-sm text-slate-500" aria-hidden="true">
                {token.state}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
};
