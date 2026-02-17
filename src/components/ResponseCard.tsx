interface ResponseCardProps {
    response: string;
  }
  
  export default function ResponseCard({ response }: ResponseCardProps) {
    return (
      <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg text-white mt-4">
        {response}
      </div>
    );
  }
  