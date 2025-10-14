import { CogIcon, HomeIcon } from "@sanity/icons";
import { StructureBuilder } from "sanity";

export const pageStructure = (singletons: any[]) => (S: StructureBuilder) =>
  S.list()
    .title("Content")
    .items([
      // Singletons
      ...singletons.map((singleton) =>
        S.listItem()
          .title(singleton.title || singleton.name)
          .icon(singleton.icon || CogIcon)
          .child(
            S.document()
              .schemaType(singleton.name)
              .documentId(singleton.name)
          )
      ),
      // Divider
      S.divider(),
      // All other documents
      ...S.documentTypeListItems().filter(
        (listItem) => !singletons.some((singleton) => singleton.name === listItem.getId())
      ),
    ]);

export const singletonPlugin = (types: string[]) => {
  return {
    name: "singletonPlugin",
    document: {
      // Hide 'Create new' for singleton documents
      newDocumentOptions: (prev: any[], { creationContext }: any) => {
        if (creationContext.type === "global") {
          return prev.filter(
            (templateItem) => !types.includes(templateItem.templateId)
          );
        }
        return prev;
      },
      // Removes the "duplicate" action for singleton documents
      actions: (prev: any[], { schemaType }: any) => {
        if (types.includes(schemaType)) {
          return prev.filter(({ action }) => action !== "duplicate");
        }
        return prev;
      },
    },
  };
};
