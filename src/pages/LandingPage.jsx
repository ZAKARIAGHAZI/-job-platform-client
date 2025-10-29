import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    // Main container - Full screen height, centered content
    <div className="min-h-screen bg-[#3096884a] flex flex-col items-center justify-center p-4">
      {/* Platform Presentation Section */}
      <section className="text-center mb-12 max-w-4xl px-4">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 md:text-6xl">
          Trouvez l'Emploi de Vos Rêves{" "}
          <span className="text-[#309689]">ou</span> le Candidat Idéal.
        </h1>
        <p className="text-xl text-gray-600 mb-8 md:text-2xl">
          Notre plateforme simplifie la connexion entre les **candidats
          talentueux** et les **employeurs** qui recrutent. Postulez en un clic
          ou publiez votre offre en quelques minutes.
        </p>
      </section>

      {/* Call-to-Action Buttons Section */}
      <section className="w-full max-w-lg">
        <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
          {/* Button for Job Seekers */}
          <Link
            to="/jobs" // Replace with your actual Job Search route
            className="flex-1 text-center py-4 px-6 border-2 border-[#309689] bg-white text-[#309689] font-bold text-lg rounded-xl shadow-lg hover:bg-[#309689] hover:text-white transition duration-300 transform hover:scale-105"
          >
            Je cherche un emploi 🔎
          </Link>

          {/* Button for Employers */}
          <Link
            to="/register?role=employer" // Suggests a quick path to register as an employer
            className="flex-1 text-center py-4 px-6 bg-[#309689] text-white font-bold text-lg rounded-xl shadow-lg hover:bg-[#309695] transition duration-300 transform hover:scale-105"
          >
            Je publie une offre 💼
          </Link>
        </div>
      </section>

      {/* Quick Access Link (Login/Register) */}
      <div className="mt-12 text-center">
        <p className="text-gray-600 text-sm">
          Déjà un compte ?{" "}
          <Link
            to="/login"
            className="text-[#309689] hover:text-[#309692] font-medium underline"
          >
            Connectez-vous ici
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
