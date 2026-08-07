"use client";

import { useIsDesktop } from "@/hooks/ui/useIsDesktop";
import { usePathname } from "@/lib/I18n/navigation";
import { SocialChatEmptyState } from "./chat/SocialChatEmptyState";
import { surface } from "@/utils/styles/surface";

type ResponsivePanesProps = {
    list: React.ReactNode;
    conversation: React.ReactNode;
};

export const MessagesClientWrapper = ({ list, conversation }: ResponsivePanesProps) => {
    const pathname = usePathname();
    const isDesktop = useIsDesktop()

    const isListView = pathname === "/messages";

    return (
        <div className="mb-5 lg:mt-5 lg:px-5">
            <div className="flex w-full h-[calc(100dvh-5rem)] lg:h-[80vh] gap-5">
                {isDesktop ? (
                    <>
                        <aside className={`block w-1/3 max-w-100 shrink-0 ${surface}`} >
                            {list}
                        </aside>

                        <section className={`w-full block flex-1 ${surface}`}>
                            {isListView ? <SocialChatEmptyState /> : conversation}
                        </section>
                    </>
                ) : (
                    <>
                        {isListView ? (
                            <aside
                                className="block w-full"
                            >
                                {list}
                            </aside>
                        ) : (
                            <section
                                className="w-full block"
                            >
                                {conversation}
                            </section>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
