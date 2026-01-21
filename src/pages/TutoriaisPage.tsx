import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function TutoriaisPage() {
    const navigate = useNavigate();

    return (
        <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-6">Tutoriais</h1>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                <p className="text-md text-yellow-800">
                    <strong>Atenção:</strong> Ainda estamos desenvolvendo os tutorias. Em breve estarão disponíveis. Caso haja alguma dúvida, por favor entre em contato com o suporte.
                </p>
                <Button
                    className="mt-3"
                    size="md"
                    onClick={() => navigate('/app/suporte')}
                >
                    Preciso de Suporte
                </Button>
            </div>
        </div>
    );
}
