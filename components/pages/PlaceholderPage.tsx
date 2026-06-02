import { AppHeader } from "@/components/layout/AppHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <>
      <AppHeader title={title} />
      <PageContainer>
        <Card>
          <Text variant="h3" className="mb-2">
            {title}
          </Text>
          <Text variant="caption">{description}</Text>
        </Card>
      </PageContainer>
    </>
  );
}
