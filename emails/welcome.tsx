import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
} from "react-email";

export default function Welcome({
  siteUrl,
  unsubscribeUrl,
}: {
  siteUrl: string;
  unsubscribeUrl: string;
}) {
  return (
    <Html lang="en">
      <Head />
      <Preview>We will email you when Daylo opens.</Preview>
      <Body
        style={{
          backgroundColor: "#eef6f2",
          fontFamily: "Arial, sans-serif",
          color: "#14201c",
        }}
      >
        <Container
          style={{ backgroundColor: "#ffffff", padding: 32, borderRadius: 12 }}
        >
          <Heading style={{ fontSize: 24 }}>Your spot is saved</Heading>
          <Text style={{ lineHeight: 1.55 }}>
            Thanks for joining the Daylo early-access list. We will email you when
            your first daily plan is ready to build.
          </Text>
          <Button
            href={`${siteUrl}/#how`}
            style={{
              backgroundColor: "#0f6b4f",
              color: "#ffffff",
              padding: "14px 24px",
              borderRadius: 12,
            }}
          >
            Preview the three steps
          </Button>
          <Text style={{ color: "#52625c", fontSize: 12 }}>
            [YOUR BUSINESS NAME AND POSTAL ADDRESS] ·{" "}
            <Link href={unsubscribeUrl}>Unsubscribe</Link>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}