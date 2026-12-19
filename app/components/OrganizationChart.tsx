"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import s from "./OrganizationChart.module.css";

type DirectReport = {
  name: string;
  role: string;
};

type DepartmentBranch = {
  name: string;
  role: string;
  image: string;
  reports: DirectReport[];
};

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const ceo = {
  name: "Filemar Ocon",
  role: "Chief Executive Officer",
  image: "/team/filemar-ocon.png",
};

const departments: DepartmentBranch[] = [
  {
    name: "Terrence Gocoyo",
    role: "Head of Operations",
    image: "/team/terrence-gocoyo.png",
    reports: [
      { name: "Owen Quiamco", role: "Technical Supervisor" },
      { name: "Jayson Pimentel", role: "Installation Team Lead" },
    ],
  },
  {
    name: "Jose Vinarao",
    role: "Head of Finance",
    image: "/team/jose-vinarao.png",
    reports: [{ name: "Emelda Ocon", role: "Account Manager" }],
  },
  {
    name: "Berverly Sayson",
    role: "Marketing Manager",
    image: "/team/berverly-sayson.png",
    reports: [{ name: "Angel Lim", role: "Marketing Specialist" }],
  },
  {
    name: "Jezzaline Remedio",
    role: "General Admin",
    image: "/team/jezzaline-remedio.png",
    reports: [{ name: "Jennifer Librando", role: "HR Specialist" }],
  },
];

/** Renders FRO Solar's leadership and reporting hierarchy inside the About section. */
export default function OrganizationChart() {
  const treeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(treeRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const reduced = Boolean(shouldReduceMotion);
  const active = reduced || isInView;

  const lineDraw = (delay: number, duration = 0.28) =>
    reduced
      ? { initial: false, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: active
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: 0, opacity: 0 },
          transition: {
            pathLength: { duration, delay, ease: EDITORIAL_EASE },
            opacity: { duration: 0.12, delay },
          },
        };

  return (
    <div className={s.orgChart} aria-labelledby="org-chart-title">
      <div className={s.header}>
        <h3 id="org-chart-title">Organization chart</h3>
        <p>Team structure and reporting lines.</p>
      </div>

      <div ref={treeRef} className={s.tree}>
        <div className={s.rootWrap}>
          <motion.div
            className={s.ceoCard}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.48, delay: 0.04, ease: EDITORIAL_EASE }
            }
          >
            <span className={s.ceoAvatar}>
              <Image
                src={ceo.image}
                alt={ceo.name}
                width={52}
                height={52}
                sizes="112px"
                quality={95}
              />
            </span>
            <div className={s.personText}>
              <strong className={s.ceoName}>{ceo.name}</strong>
              <span className={s.ceoRole}>{ceo.role}</span>
            </div>
          </motion.div>
        </div>

        <div className={s.desktopBus} aria-hidden="true">
          <svg
            className={s.desktopBusSvg}
            viewBox="0 0 800 52"
            preserveAspectRatio="none"
          >
            <motion.path
              className={s.connectorPath}
              d="M 400 0 V 26"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.14, 0.22)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 400 26 H 100"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.28, 0.28)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 400 26 H 700"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.28, 0.28)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 100 26 V 52"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.46, 0.2)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 300 26 V 52"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.4, 0.2)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 500 26 V 52"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.4, 0.2)}
            />
            <motion.path
              className={s.connectorPath}
              d="M 700 26 V 52"
              vectorEffect="non-scaling-stroke"
              {...lineDraw(0.46, 0.2)}
            />
          </svg>
        </div>

        <ul
          className={s.branches}
          aria-label="Departments reporting to the Chief Executive Officer"
        >
          {departments.map((department, branchIndex) => {
            const isLastBranch = branchIndex === departments.length - 1;
            const branchDelay = 0.42 + branchIndex * 0.08;

            return (
              <li className={s.branch} key={department.name}>
                {!isLastBranch && (
                  <svg
                    className={s.mobileBranchSpine}
                    viewBox="0 0 16 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      className={s.connectorPath}
                      d="M 1 0 V 100"
                      vectorEffect="non-scaling-stroke"
                      {...lineDraw(0.16 + branchIndex * 0.1, 0.26)}
                    />
                  </svg>
                )}
                <svg
                  className={s.mobileBranchElbow}
                  viewBox="0 0 16 42"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    className={s.connectorPath}
                    d="M 1 0 V 41 H 16"
                    vectorEffect="non-scaling-stroke"
                    {...lineDraw(0.18 + branchIndex * 0.1, 0.24)}
                  />
                </svg>

                <motion.div
                  className={s.headCard}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: 0.46,
                          delay: branchDelay,
                          ease: EDITORIAL_EASE,
                        }
                  }
                >
                  <span className={s.headAvatar}>
                    <Image
                      src={department.image}
                      alt={department.name}
                      width={44}
                      height={44}
                      sizes="112px"
                      quality={95}
                    />
                  </span>
                  <div className={s.personText}>
                    <strong className={s.headName}>{department.name}</strong>
                    <span className={s.headRole}>{department.role}</span>
                  </div>
                </motion.div>

                <ul
                  className={s.reports}
                  aria-label={`Team reporting to ${department.name}`}
                >
                  {department.reports.map((member, reportIndex) => {
                    const isLastReport =
                      reportIndex === department.reports.length - 1;
                    const reportDelay =
                      branchDelay + 0.14 + reportIndex * 0.08;

                    return (
                      <li className={s.report} key={member.name}>
                        {!isLastReport && (
                          <svg
                            className={s.reportSpine}
                            viewBox="0 0 20 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <motion.path
                              className={s.connectorPath}
                              d="M 1 0 V 100"
                              vectorEffect="non-scaling-stroke"
                              {...lineDraw(reportDelay - 0.04, 0.24)}
                            />
                          </svg>
                        )}
                        <svg
                          className={s.reportElbow}
                          viewBox="0 0 20 50"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <motion.path
                            className={s.connectorPath}
                            d="M 1 0 V 49 H 20"
                            vectorEffect="non-scaling-stroke"
                            {...lineDraw(reportDelay - 0.04, 0.24)}
                          />
                        </svg>

                        <motion.div
                          className={s.memberCard}
                          initial={reduced ? false : { opacity: 0, y: 10 }}
                          animate={
                            active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                          }
                          transition={
                            reduced
                              ? { duration: 0 }
                              : {
                                  duration: 0.44,
                                  delay: reportDelay,
                                  ease: EDITORIAL_EASE,
                                }
                          }
                        >
                          <strong className={s.memberName}>{member.name}</strong>
                          <span className={s.memberRole}>{member.role}</span>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
