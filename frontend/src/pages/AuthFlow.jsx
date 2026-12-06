import "./AuthFlow.css";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

import TopBar from "../components/TopBar";

import EmailForm from "../features/auth/EmailForm";
import PasswordForm from "../features/auth/PasswordForm";
import TwoFacForm from "../features/auth/TwoFacForm";

import toast from "../utils/toast";
import serverApi from "../api/server";
import Loading from "./Loading";

const INITIAL_DATA = {};

const STEPS = [
  { id: "email", Component: EmailForm },
  { id: "password", Component: PasswordForm },
  { id: "otp", Component: TwoFacForm },
];

const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

function AuthFlow() {
  const [[stepIndex, direction], setStepState] = useState([0, 1]);
  const [formData, setFormData] = useState(INITIAL_DATA);

  const [userLoading, setUserLoading] = useState(false);

  const fetchUser = async () => {
    try {
      setUserLoading(true);
      const response = await serverApi.getUser();
      if (!response.success) throw Error(response.msg);
      window.location.href = "/verification";
    } catch (error) {
    } finally {
      setUserLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const goTo = (targetIndex, patch = {}) => {
    const clampedIndex = Math.max(0, Math.min(targetIndex, STEPS.length - 1));
    setFormData((prev) => ({ ...prev, ...patch }));
    setStepState(([currentIndex]) => [clampedIndex, clampedIndex >= currentIndex ? 1 : -1]);
  };

  const currentStep = STEPS[stepIndex];
  const StepComponent = currentStep.Component;

  if (userLoading) return <Loading />;

  return (
    <>
      <TopBar />
      <div className="page">
        <div className="login-form" style={{ overflow: "hidden", position: "relative" }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.05, ease: "easeOut" }}
            >
              <StepComponent
                data={formData}
                stepIndex={stepIndex}
                goTo={goTo}
                next={(patch) => goTo(stepIndex + 1, patch)}
                back={() => goTo(stepIndex - 1)}
                onComplete={(finalPatch = {}) => {
                  onComplete?.({ ...formData, ...finalPatch });
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

export default AuthFlow;
