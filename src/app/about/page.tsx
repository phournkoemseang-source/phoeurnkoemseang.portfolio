import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
} from "@once-ui-system/core";
import { baseURL, about, person, social } from "@/resources";
import TableOfContents from "@/components/about/TableOfContents";
import { LocaleContent } from "@/components/LocaleContent";
import { T } from "@/components/T";
import styles from "@/components/about/about.module.scss";
import React from "react";
import type { About as AboutContent } from "@/types";

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

function getProjectKey(company: string): string {
  const map: Record<string, string> = {
    "Kamrieng High School": "kamrieng",
    "HR-Payroll-System": "hrpayroll",
    "NekMak Restaurant (First Version)": "nekmak",
    "Service Rental Vehicles - VC1 Project": "rental",
    "Music Player": "music",
    "Online Shopping (E-commerce)": "ecommerce",
  };
  return map[company] || company.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const skillKeys: Record<string, string> = {
  "Programming Languages": "skills.programming",
  "Frontend Development": "skills.frontend",
  "Backend & Frameworks": "skills.backend",
  "Mobile & E-commerce": "skills.mobile",
  Database: "skills.database",
  "Development, DevOps & CMS": "skills.devops",
  "Data Analysis": "skills.dataAnalysis",
  "Design & Collaboration": "skills.design",
  "Soft Skills": "skills.softSkills",
};

function ExperienceList({ experiences }: { experiences: AboutContent["work"]["experiences"] }) {
  return (
    <Column fillWidth gap="l" marginBottom="40">
      {experiences.map((experience, index) => {
        const projectKey = experience.id ?? getProjectKey(experience.company);
        return (
          <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth>
            <Row fillWidth horizontal="between" vertical="end" marginBottom="4">
              <Text id={experience.id ?? experience.company} variant="heading-strong-l">
                <LocaleContent kh={`experience.${projectKey}.company`}>
                    {experience.company}
                  </LocaleContent>
              </Text>
              <Text variant="heading-default-xs" onBackground="neutral-weak">
                {experience.timeframe}
              </Text>
            </Row>
            <Text variant="body-default-s" onBackground="brand-weak" marginBottom="m">
              <LocaleContent kh={`experience.${projectKey}.role`}>
                {experience.role}
              </LocaleContent>
            </Text>
            <Column as="ul" gap="16">
              {experience.achievements.map(
                (achievement: React.ReactNode, idx: number) => (
                  <Text
                    as="li"
                    variant="body-default-m"
                    key={`${experience.company}-${idx}`}
                  >
                    <LocaleContent kh={`experience.${projectKey}.desc${idx + 1}`}>
                      {achievement}
                    </LocaleContent>
                  </Text>
                ),
              )}
            </Column>
            {experience.links && (
              <Row gap="8" wrap paddingTop="12">
                {experience.links.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    prefixIcon={link.icon}
                    label={link.label}
                    size="s"
                    weight="default"
                    variant="secondary"
                  />
                ))}
              </Row>
            )}
            {experience.images && experience.images.length > 0 && (
              <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                {experience.images.map((image, index) => (
                  <Row
                    key={index}
                    border="neutral-medium"
                    radius="m"
                    minWidth={image.width}
                    height={image.height}
                  >
                    <Media
                      enlarge
                      radius="m"
                      sizes={image.width.toString()}
                      alt={image.alt}
                      src={image.src}
                    />
                  </Row>
                ))}
              </Row>
            )}
          </Column>
        );
      })}
    </Column>
  );
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      labelKey: "about.title",
      display: about.intro.display,
      items: [],
    },
    {
      title: about.experience.title,
      labelKey: "aboutPage.experience.title",
      display: about.experience.display,
      items: about.experience.experiences.map((experience) => ({
        id: experience.id ?? experience.company,
        label: experience.company,
      })),
    },
    {
      title: about.work.title,
      labelKey: "aboutPage.work.title",
      display: about.work.display,
      items: about.work.experiences.map((experience) => ({
        id: experience.id ?? experience.company,
        label: experience.company,
      })),
    },
    {
      title: about.studies.title,
      labelKey: "aboutPage.education.title",
      display: about.studies.display,
      items: about.studies.institutions.map(({ name }) => ({ id: name, label: name })),
    },
    {
      title: about.technical.title,
      labelKey: "aboutPage.skills.title",
      display: about.technical.display,
      items: about.technical.skills.map(({ title }) => ({ id: title, label: title })),
    },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatarAbout ?? person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Row fillWidth s={{ direction: "column"}} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatarAbout ?? person.avatar} size="xl" />
            <Row gap="8" vertical="center">
              <Icon onBackground="accent-weak" name="globe" />
              <T k="person.location" />
            </Row>
            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    <T k={`language.${language}`} />
                  </Tag>
                ))}
              </Row>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Row paddingX="8"><T k="about.scheduleCall" /></Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              <T k="person.role" />
            </Text>
            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social
                      .filter((item) => item.essential)
                      .map(
                  (item) =>
                    item.link && (
                      <React.Fragment key={item.name}>
                        <Row s={{ hide: true }}>
                          <Button
                            key={item.name}
                            href={item.link}
                            prefixIcon={item.icon}
                            label={item.name}
                            size="s"
                            weight="default"
                            variant="secondary"
                          />
                        </Row>
                        <Row hide s={{ hide: false }}>
                          <IconButton
                            size="l"
                            key={`${item.name}-icon`}
                            href={item.link}
                            icon={item.icon}
                            variant="secondary"
                          />
                        </Row>
                      </React.Fragment>
                    ),
                )}
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              <LocaleContent kh="aboutPage.intro.p1">
                {about.intro.description}
              </LocaleContent>
            </Column>
          )}

          {about.experience.display && (
            <>
              <Heading
                as="h2"
                id={about.experience.title}
                variant="display-strong-s"
                marginBottom="m"
              >
                <LocaleContent kh="aboutPage.experience.title">
                  {about.experience.title}
                </LocaleContent>
              </Heading>
              <ExperienceList experiences={about.experience.experiences} />
            </>
          )}

          {about.work.display && (
            <>
              <Heading as="h2" id={about.work.title} variant="display-strong-s" marginBottom="m">
                <LocaleContent kh="aboutPage.work.title">{about.work.title}</LocaleContent>
              </Heading>
              <ExperienceList experiences={about.work.experiences} />
            </>
          )}

          {about.studies.display && (
            <>
              <Heading as="h2" id={about.studies.title} variant="display-strong-s" marginBottom="m">
                <LocaleContent kh="aboutPage.education.title">{about.studies.title}</LocaleContent>
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => {
                  const khKey = institution.name.includes("PNC")
                    ? "aboutPage.education.pnc"
                    : "aboutPage.education.highschool";
                  return (
                    <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                      <Text id={institution.name} variant="heading-strong-l">
                        {institution.name}
                      </Text>
                      <Text variant="heading-default-xs" onBackground="neutral-weak">
                        <LocaleContent kh={khKey}>
                          {institution.description}
                        </LocaleContent>
                      </Text>
                    </Column>
                  );
                })}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                <LocaleContent kh="aboutPage.skills.title">{about.technical.title}</LocaleContent>
              </Heading>
              <Column fillWidth gap="l">
                {about.technical.skills.map((skill, index) => {
                  const skillKey = skillKeys[skill.title] ?? skill.title;
                  return (
                    <Column key={`${skill.title}-${index}`} fillWidth gap="4">
                      <Text id={skill.title} variant="heading-strong-l">
                        <LocaleContent kh={skillKey}>{skill.title}</LocaleContent>
                      </Text>
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        <LocaleContent kh={`${skillKey}.desc`}>{skill.description}</LocaleContent>
                      </Text>
                      {skill.tags && skill.tags.length > 0 && (
                        <Row wrap gap="8" paddingTop="8">
                          {skill.tags.map((tag, tagIndex) => (
                            <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                              <LocaleContent kh={`softSkills.${tag.icon}`}>{tag.name}</LocaleContent>
                            </Tag>
                          ))}
                        </Row>
                      )}
                      {skill.images && skill.images.length > 0 && (
                        <Row fillWidth paddingTop="m" gap="12" wrap>
                          {skill.images.map((image, index) => (
                            <Row
                              key={index}
                              border="neutral-medium"
                              radius="m"
                              minWidth={image.width}
                              height={image.height}
                            >
                              <Media
                                enlarge
                                radius="m"
                                sizes={image.width.toString()}
                                alt={image.alt}
                                src={image.src}
                              />
                            </Row>
                          ))}
                        </Row>
                      )}
                    </Column>
                  );
                })}
              </Column>
            </>
          )}
        </Column>
      </Row>
    </Column>
  );
}