import Button from '@mui/material/Button';
import { MoveRight } from "lucide-react";

const ContactButton = ({ text = "Get In Touch", onClick }) => {
  return (
    <Button 
      variant="contained" 
      onClick={onClick}
      className="bg-blue-500 text-white hover:bg-blue-700 flex items-center gap-1 sm:gap-2"
      sx={{
        borderRadius: '9999px',
        textTransform: 'none',
        padding: { xs: '6px 16px', sm: '8px 20px' },
        fontSize: { xs: '12px', sm: '14px' },
        fontFamily: '"Inter", sans-serif'
      }}
    >
        <span className="whitespace-nowrap">{text}</span>
        <MoveRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
    </Button>
  )
}

export default ContactButton