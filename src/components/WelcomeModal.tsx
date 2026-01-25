import Button from "./Button"
import { WineraLogo } from "./icons"

type WelcomeModalProps = {
    isOpen: boolean;
    onClose: () => void;
}

export const WelcomeModal = ({ isOpen, onClose }: WelcomeModalProps) => {
    return isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fadeIn">
                {/* Header do Modal */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                    <div className="flex items-center gap-3 mb-2">
                        <WineraLogo />
                        <h2 className="text-2xl font-bold">Bem-vindo ao Rifei!</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                            VERSÃO BETA
                        </span>
                    </div>
                </div>

                {/* Conteúdo do Modal */}
                <div className="p-6 space-y-4">
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-blue-600 text-sm font-bold">1</span>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Estamos em fase de testes</p>
                                <p className="text-sm text-gray-600">Algumas funcionalidades ainda estão em desenvolvimento.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-blue-600 text-sm font-bold">2</span>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Seu feedback é importante</p>
                                <p className="text-sm text-gray-600">Ajude-nos a melhorar compartilhando suas sugestões.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-blue-600 text-sm font-bold">3</span>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Melhorias constantes</p>
                                <p className="text-sm text-gray-600">Novos recursos serão adicionados regularmente.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                        <p className="text-xs text-yellow-800">
                            <strong>Atenção:</strong> Por estar em beta, recomendamos não usar para campanhas oficiais ainda.
                        </p>
                    </div>
                </div>

                {/* Footer do Modal */}
                <div className="p-6 pt-0">
                    <Button
                        onClick={onClose}
                        className="w-full"
                    >
                        Entendi, vamos começar!
                    </Button>
                </div>
            </div>
        </div>
    ) 
}