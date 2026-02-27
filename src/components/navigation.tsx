import {
	SignInButton,
	SignOutButton,
	SignUpButton,
	SignedIn,
	SignedOut,
} from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const Navigation = () => {
	return (
		<nav className="border-b border-[var(--foreground)]/10">
			<div className="flex gap-10 container h-16 items-center px-4  mx-auto">
				<div className="text-xl font-semibold">RAG Chatbot</div>

				<div className="my-auto flex gap-4">
					<Link href="chat">Chat</Link>
					<Link href="upload">Upload documents</Link>
				</div>

				<div className="flex ml-auto gap-2">
					<SignedOut>
						<SignInButton mode="modal">
							<Button variant="ghost">Sign In</Button>
						</SignInButton>
						<SignUpButton mode="modal">
							<Button>Sign Up</Button>
						</SignUpButton>
					</SignedOut>

					<SignedIn>
						<SignOutButton>
							<Button variant="outline">Sign Out</Button>
						</SignOutButton>
					</SignedIn>
				</div>
			</div>
		</nav>
	);
};
