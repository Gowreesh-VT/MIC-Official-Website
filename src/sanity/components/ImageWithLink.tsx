import { Button, Card, Flex, Stack, Text, TextInput } from "@sanity/ui";
import { useToast } from "@sanity/ui/toast";
import type { ObjectInputProps } from "sanity";
import { shareUrl } from "../lib/image";

/** The normal image field, plus a CDN link to copy once a picture is uploaded. */
export function ImageWithLink(props: ObjectInputProps) {
  const toast = useToast();
  const ref = (props.value?.asset as { _ref?: string } | undefined)?._ref;
  const url = ref && shareUrl(ref);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.push({ status: "success", title: "Link copied" });
    } catch {
      toast.push({ status: "error", title: "Could not copy. Select the link and copy it by hand." });
    }
  };

  return (
    <Stack gap={4}>
      {props.renderDefault(props)}
      {url && (
        <Card border padding={3} radius={2}>
          <Stack gap={3}>
            <Text as="label" htmlFor={`${props.id}-link`} size={1} weight="medium">
              Link to this image
            </Text>
            <Flex gap={2}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <TextInput id={`${props.id}-link`} readOnly value={url} onFocus={(e) => e.currentTarget.select()} />
              </div>
              <Button text="Copy link" tone="primary" onClick={() => copy(url)} />
            </Flex>
            <Text size={1} muted>
              Works anywhere, and anyone with the link can open the image.
            </Text>
          </Stack>
        </Card>
      )}
    </Stack>
  );
}
