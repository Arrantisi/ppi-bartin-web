"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UpdateProfileField } from "@/components/field/account-related/update-profile";
import { getProfileUser } from "@/server/data/users";
import { useQuery } from "@tanstack/react-query";
import { IconArrowNarrowLeft, IconShieldLock } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { DeleteAccountButton } from "./delete-account-button";

export const UpdateProfileComponent = () => {
	const router = useRouter();

	const { data: user } = useQuery({
		queryKey: ["getUpdateProfile"],
		queryFn: () => getProfileUser(),
	});

	if (!user) {
		return null;
	}

	return (
		<div className="mx-auto mb-16 max-w-2xl space-y-6">
			<header className="border-b border-landing-border pb-5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
						<span
							aria-hidden="true"
							className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
						/>
						Akun · Edit Profil
					</span>
					{user.username && (
						<Button
							variant="outline"
							size="sm"
							onClick={() => router.push("/home/profile")}
							className="rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
						>
							<IconArrowNarrowLeft aria-hidden className="size-4" />
							Kembali
						</Button>
					)}
				</div>
				<h1
					className="mt-3 font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
					style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
				>
					Edit <em className="italic text-landing-lamp-glow">profil</em>
				</h1>
				<p className="mt-1.5 text-sm text-landing-cream-muted">
					Perbarui data akademik dan kontak kamu di portal PPI Bartın.
				</p>
			</header>

			<div className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 sm:p-6">
				<UpdateProfileField {...user} />
			</div>

			<Card className="rounded-2xl border-2 border-destructive/30 bg-destructive/5 shadow-none">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 font-display text-lg font-medium text-destructive">
						<IconShieldLock className="size-5 text-destructive" />
						Danger Zone
					</CardTitle>
					<CardDescription className="text-landing-cream-muted">
						Tindakan ini akan menghapus akun dan semua data terkait akun kamu. Tindakan ini tidak dapat dibatalkan.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<DeleteAccountButton />
				</CardContent>
			</Card>
		</div>
	);
};