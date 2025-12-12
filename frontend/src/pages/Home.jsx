import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, FileCheck, Shield, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-100/20">
        <div className="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-40">
          <div className="px-6 lg:px-0 lg:pt-4">
            <div className="mx-auto max-w-2xl">
              <div className="max-w-lg">
                <div className="mt-24 sm:mt-32 lg:mt-16">
                  <span className="rounded-full bg-blue-600/10 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10">
                    Nouveau : Modèles 2025
                  </span>
                </div>
                <h1 className="mt-10 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                  Vos documents administratifs en quelques clics
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Générez gratuitement des lettres de résiliation, des attestations et des courriers officiels. Sans inscription, 100% conforme.
                </p>
                <div className="mt-10 flex items-center gap-x-6">
                  <Link to="/documents" className="btn-primary">
                    Créer un document
                  </Link>
                  <a href="#features" className="text-sm font-semibold leading-6 text-slate-900">
                    En savoir plus <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen">
            <div className="absolute inset-y-0 right-1/2 -z-10 -mr-10 w-[200%] skew-x-[-30deg] bg-white shadow-xl shadow-blue-600/10 ring-1 ring-blue-50 md:-mr-20 lg:-mr-36" aria-hidden="true" />
            <div className="shadow-lg md:rounded-3xl">
              <div className="bg-blue-500 [clip-path:inset(0)] md:[clip-path:inset(0_round_theme(borderRadius.3xl))]">
                <div className="absolute -inset-y-px left-1/2 -z-10 ml-10 w-[200%] skew-x-[-30deg] bg-blue-100 opacity-20 ring-1 ring-inset ring-white md:ml-20 lg:ml-36" aria-hidden="true" />
                <div className="relative px-6 pt-8 sm:pt-16 md:pl-16 md:pr-0">
                  <div className="mx-auto max-w-2xl md:mx-0 md:max-w-none">
                    <div className="w-screen overflow-hidden rounded-tl-xl bg-slate-900 ring-1 ring-white/10">
                      <div className="flex bg-slate-800/40 ring-1 ring-white/5">
                        <div className="-mb-px flex text-sm font-medium leading-6 text-slate-400">
                          <div className="border-b border-r border-b-white/20 border-r-white/10 bg-white/5 px-4 py-2 text-white">resiliation_box.pdf</div>
                          <div className="border-r border-slate-600/10 px-4 py-2">apercu.pdf</div>
                        </div>
                      </div>
                      <div className="px-6 pb-14 pt-6 text-slate-300 text-xs font-mono leading-loose">
                        <p>Madame, Monsieur,</p>
                        <p className="mt-4">Par la présente, je vous informe de ma volonté de résilier mon abonnement...</p>
                        <p className="mt-4 text-blue-400"># Document généré automatiquement</p>
                        <p className="text-blue-400"># Conforme aux lois françaises</p>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 md:rounded-3xl" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Pourquoi nous choisir ?</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            L'administratif n'a jamais été aussi simple
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                <FileCheck className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                Modèles Validés
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                <p className="flex-auto">Tous nos modèles sont vérifiés et mis à jour régulièrement pour garantir leur conformité légale.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                <Shield className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                100% Privé
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                <p className="flex-auto">Vos données ne sont pas stockées sur nos serveurs. Tout est généré à la volée pour protéger votre vie privée.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                <Clock className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                Rapide & Gratuit
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                <p className="flex-auto">Pas d'inscription, pas de carte bancaire. Obtenez votre document PDF en moins de 2 minutes.</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
