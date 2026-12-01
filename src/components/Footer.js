import Link from "next/link";
import SendFeedback from "./SendFeedbackmini";
import { FaFacebook, FaTiktok } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer border border-b-transparent border-t-gray-300 bg-stone-300/50">
            <div className="flex justify-around items-center gap-2 my-5 mx-8 text-gray-600">
            
                <div className="flex justify-center items-center gap-14">
                    <SendFeedback/>
                </div>
                
                <div className="flex-col gap-8 justify-center items-center">
                    <div>
                        <p className="text-xs">&copy; 2026 clanpraises.com  All rights reserved.</p>
                    </div>

                    <div>
                        <div className="flex gap-8 text-sm mt-7">
                        <Link href="/about" className="hover:underline">About</Link>
                        <Link href="/contact" className="hover:underline">Contact</Link>
                        <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                        </div>
                        {/*<Link href="/terms">Terms of Service</Link>*/}
                    </div>
                </div>

                <div className="flex gap-12">
                    <div>
                        <Link href={"https://www.facebook.com/people/Clan-praises/61587423537078/"}>
                            <div className="bg-white/30 rounded border border-gray-300 p-0.5">
                            <FaFacebook className="text-gray-500/80" size={20}/>
                            </div>
                        </Link>
                    </div> 
                    <div>
                        <Link href={"https://vm.tiktok.com/ZS958J5s9yS4F-bQuLH/"}>
                            <div className="bg-white/30 rounded border border-gray-300 p-0.5">
                            <FaTiktok className="text-gray-500/80" size={20}/>
                            </div>
                        </Link>
                    </div> 
                </div>
            </div>
        </footer>
    );
}